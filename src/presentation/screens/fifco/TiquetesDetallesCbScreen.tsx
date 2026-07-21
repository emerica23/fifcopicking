import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity, Pressable, Modal, ScrollView, FlatList } from 'react-native';
import { useTiqueteStore } from './storeTiquete';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MyIcon } from '../../components/ui/MyIcon';
import { Button, CheckBox } from '@ui-kitten/components';
import { useFocusEffect } from '@react-navigation/native';
import { globalStyles } from '../../theme/global.styles';
import { gu } from 'date-fns/locale';
import { encode } from 'base-64';
import { USUARIO, CLAVE, RUTA } from "@env";
import axios from 'axios';
import CausasRechazoModal from './CausasRechazoModal';
import { confirmarTiquete } from '../../../actions/products/confirmarTiquete';
import { statusLineaTarima } from '../../../actions/products/statusLineaTarima';
import { useTarimaCbStore } from './storeTarimasCb';

// import data_causa_rechazo from '../../../data/causa_rechazo.json';

type RootStackParamList = {
  //TiquetesDetalles: { guia: string };
  TiquetesDetallesCb: { dataRecibida: any, ot: string, usuario?: string};
};

type Props = NativeStackScreenProps<RootStackParamList, 'TiquetesDetallesCb'>;

const procesarTiquete = async (im_status:string,im_bahia:string,
  im_preparador:string, im_guia:string, im_picking:string, im_werks:string) =>{
  try{

    let data_procesada = JSON.stringify({
      ZWM_CONFIRMA_TARIMA_V2_NPUT: {
        'Import': {
          'IM_STATUS': im_status,
          'IM_BAHIA': im_bahia,
          'IM_PREPARADOR': im_preparador,
          'IM_GUIA': im_guia,
          'IM_PICKING': im_picking,
          'IM_WERKS': im_werks,
        },
      },
    });

    const url = RUTA + '/ws_ZWM_CONFIRMA_TARIMA_V2';

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
      },
      data: data_procesada,
    };

    axios.request(config)
      .then(response => {
        // VERIFICAR LA RESPUESTA DE ESTE ENDPOINT
        const resultado = response.data['ZWM_CONFIRMA_TARIMA_V2_OUTPUT'];
        if (resultado['Export']['EX_ERROR'] === null) {
          const datos = resultado['Export']['EX_ERROR_TXT'];
          Alert.alert("linea procesada","Exitoso");
        } else {
          Alert.alert('Fallo la aplicacion');
        }
      })
      .catch(error => {
        console.log('TiqueteDetallesCbScreen, Error validando el usuario: ', error);
      });
    } catch (error) {
      console.log('Error TiqueteDetallesCbScreen' , error);
    }
  };


const TiquetesDetallesCBScreen: React.FC<Props> = ({ route, navigation }) => {
  const {dataRecibida, ot, usuario} = route.params;
  const { data, setData, updateCantidadConfirmada, toggleItemSelected, toggleItemRechazado, setCausaRechazo } = useTarimaCbStore();

  const [expandedSections, setExpandedSections] = useState<Record<number, boolean>>({});
  console.log("DATA RECIBIDA EN EL DETALLE DEL TIQUETE", dataRecibida);

  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [causaRechazoSelected, setCausaRechazoSelected] = useState("");
  const [miEstado, setMiEstado] = useState({key:'P',value:'Pendiente', color:'yellow'}); // estadoInicial es el estado inicial para cada fila
  const [causasRechazo, setCausasRechazo] = useState();
  const [iconColor, setIconColor] = useState('yellow');
  const [modalData, setModalData] = useState({ codProducto: '', bahia: '', tiquete:'' });
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const guia = data[0]?.GUIA;

  // Estado para manejar la sección expandida
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const colors = {
    Pendiente: 'yellow',
    Aprobado: 'green',
    Rechazado:'red'
  };

  useEffect(() => {
    navigation.setOptions({ title:'Detalle de la Orden:' + ot });
  });
  // Cuando entra la pantalla, carga la data recibida en el store
  useEffect(() => {    
    const fetchCausasRechazo = async() =>{
      await getCausasRechazo();      
    };
    fetchCausasRechazo();

    //console.log("Data recibida en el detalle del tiquete", dataRecibida);

    if (dataRecibida?.length > 0) {
      setData(dataRecibida);
    }
  }, [setData]);
  //}, [dataRecibida, setData]);

  // Filtrar datos por la guía seleccionada y agrupar por BAHIA
  // const groupedData = Object.values(
  //   dataRecibida.filter((item) => item.OT === ot).reduce((acc, item) => {
  //     if (!acc[item.BAHIA]) {
  //       acc[item.BAHIA] = {
  //         BAHIA: item.BAHIA,
  //         data: [],
  //         totalCantidadConfirmada: 0,
  //       };
  //     }
  //     acc[item.BAHIA].data.push(item);
  //     acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;      
  //     return acc;
  //   }, {} as { [key: string]: { BAHIA: string; dataRecibida: any[]; totalCantidadConfirmada: number } })
  // );

 // Agrupa por BAHIA
  const groupData = useCallback((items: any[]) => {
    const grouped = items.reduce((acc, item) => {
      if (!acc[item.BAHIA]) {
        acc[item.BAHIA] = { title: `Bahía ${item.BAHIA}`, BAHIA: item.BAHIA,data: [], totalCantidadConfirmada: 0 };
      }
      acc[item.BAHIA].data.push(item);
      acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as Record<number, { title: string; data: any[] }>);

    return Object.values(grouped);
  }, []);

  const groupedData = groupData(data);  

  const handleToggleSection = (bahia: string) => {
    setExpandedSection(expandedSection === bahia ? null : bahia); // Alterna entre expandir y contraer la sección
  };

  const handleToggleItem = (bahia: number, codigoMaterial: string) => {
    toggleItemSelected(ot, bahia, codigoMaterial);
  };

  const validarDetalleTiquete = () => {
    const lineasPendientes = data.some(item => item.isSelected === false && item.GUIA === guia);
    if (lineasPendientes) {
      Alert.alert("Error", "No se puede procear el Tiquete ya que hay líneas sin Procesar!");
    } else {
      Alert.alert(
        `Confirmar Procesar el OT \n Numero: ${ot}`,
        `Desea procear el tiquete seleccionado`,
        [
          {
            text: 'Cancelar',
            style: 'cancel',
          },
          {
            text: 'Confirmar',
            onPress: async () => {
              const dataDetalle = dataRecibida.filter(item => item.OT === ot);
              if (dataDetalle){
                const resultado = await confirmarTiquete('3', dataDetalle[0].BAHIA?.toString(), 
                  dataDetalle[0].PERNR, dataDetalle[0].GUIA, 'S', dataDetalle[0].WERKS);
                await statusLineaTarima(dataDetalle);
                if (resultado === true){
                  Alert.alert("EXITO", "Se proceso correctamente el tiquete");
                }
              }
            },
          },
        ]
      );
    }
  };

  const procesarBahia = (bahia:string) => {
    const lineasPendientes = dataRecibida.some(item => item.isSelected === false && item.GUIA === guia && item.BAHIA === bahia);
    if (lineasPendientes) {
      Alert.alert("Error", "No se puede procesar la bahia ya que hay líneas sin Procesar!");
    } else {
      Alert.alert(
        `Confirmar Procesar la bahia \n Numero: ${bahia}`,
        ` Desea procear la bahia seleccionada?`,
        [
          {
            text: 'Cancelar',
            style: 'cancel',
          },
          {
            text: 'Confirmar',
            onPress: async () => {
              // const dataDetalle = dataRecibida.filter(item => item.GUIA === guia && item.BAHIA === parseInt(bahia, 10));
              const dataDetalle = data.filter(item => item.GUIA === guia && item.BAHIA === parseInt(bahia, 10));
              if (dataDetalle !== undefined){
                //statusLineaTarima(dataDetalle);
                const resultado = await confirmarTiquete('3', dataDetalle[0].BAHIA.toString(), dataDetalle[0].PERNR, dataDetalle[0].GUIA, 'S', dataDetalle[0].WERKS);
                console.log("Detalle Tiquete a Procesar......:", dataDetalle);
                await statusLineaTarima(dataDetalle);
                if (resultado === true){
                  Alert.alert(`La Bahia ${bahia} se proceso correctamente.`);
                  navigation.navigate('LectorCodigoBarras');
                }
              }
            },
          },
        ]
      );
    }
  };

  const handleConfirmQuantity = (item: typeof data[0], newQuantity: number) => {
    if (newQuantity < item.CANTIDAD) {
      Alert.alert(
        `Confirmación del producto \n ${item.MAKTX}`,
        `La cantidad ingresada: ${newQuantity} \n Es menor a la cantidad original ${item.CANTIDAD}. \n ¿Desea continuar?`,
        [
          {
            text: 'Cancelar',
            style: 'cancel',
          },
          {
            text: 'Confirmar',
            onPress: () => updateCantidadConfirmada(item.GUIA,  item.BAHIA, item.MATNR, newQuantity),
          },
        ]
      );
    } else {
      updateCantidadConfirmada(item.GUIA, item.BAHIA, item.MATNR, newQuantity);
    }
  };

  const confirmarProcesarTiquete = (im_status:string,im_bahia:string, 
    im_preparador:string, im_guia:string, im_picking:string, im_werks:string) => {
    // setLoading(true);
    const mensaje: string="Desea procesar el tiquete seleccionado?";
    try {    
      const respuesta = Alert.alert('Confirmación', mensaje, [
                        {
                          text: 'Cancelar',
                          onPress: () => console.log('Cancelo el proceso'),
                          style: 'cancel',
                        },
                        {text: 'Si', onPress: () => procesarTiquete(im_status,im_bahia,
                          im_preparador, im_guia, im_picking, im_werks)},
                      ]);
    } catch (error) {
      console.log("Error AsignacionAutomaticaScree" , error);
    }
  };

  const confirmarProcesarLinea = (cantidadConfirmada, cantidad, estatus, bahia, codigoProducto, guia, werks, item, tipoProceso:string) => {
    // setLoading(true);
    let mensaje = '';
    let titulo = '';
    if (tipoProceso ==='A'){
      titulo = 'APROBAR';
      mensaje = `Desea Aprobar la linea seleccionada? \n Producto: ${parseInt(codigoProducto,10)}`;
    }else{
      titulo = 'RECHAZAR';
      mensaje = `Desea Rechazar la linea seleccionada? \n Producto: ${parseInt(codigoProducto,10)}`;
    }

    try {    
      const respuesta = Alert.alert(titulo, mensaje, [
                        {
                          text: 'Cancelar',
                          onPress: () => console.log('Cancelo el proceso'),
                          style: 'cancel',
                        },
                        {text: 'Si', onPress: () => {
                            //await procesarLinea(cantidadConfirmada, cantidad, estatus, bahia, codigoProducto, guia, werks);
                            toggleItemSelected(ot, bahia, codigoProducto);
                            console.log("Respuesta del toggle",data);
                            if (tipoProceso === 'R'){
                              toggleItemRechazado(guia, bahia, codigoProducto);
                            }
                          },
                        },
                      ]);
    } catch (error) {
      console.log('Error AsignacionAutomaticaScree', error);
    }
  };

const confirmarIncidenteLinea = (codigoProducto,item) => {
    // setLoading(true);

    let mensaje = '';
    let titulo = '';
    titulo = 'INCIDENTE';
    mensaje = `Desea agregar un Incidente la linea seleccionada? \n Producto: ${parseInt(codigoProducto,10)}`;

    try {
      Alert.alert(titulo, mensaje, [
        {
          text: 'Cancelar',
          onPress: () => console.log('Cancelo el proceso'),
          style: 'cancel',
        },
        {text: 'Si', onPress: () => {
          setLoading(true);
          setSelectedProduct(item);
          setModalCausaRechazoVisible(true);
          setLoading(false);
          },
        },
      ]);
    } catch (error) {
      console.log("Error AsignacionAutomaticaScree" , error);
    }
  };


  function obtenerEstructura(datos: Causa[]): {ID: number;  IDCAUSA: string; DESCRIPCION: string }[] {    
    return datos.map((item,index) => ({
        ID: index,
        IDCAUSA: item.IDCAUSA,
        DESCRIPCION: item.DESCRIPCION,
    }));
  }


  const getCausasRechazo = async () => {
    setLoading(true);
    try{

      const url = await `${RUTA}/ws_ZWM_CAUSAS_RECHAZO_V2`;
      // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CAUSAS_RECHAZO_V2'
      
      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: url,
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
        },
      };

      // COMENTADO TEMPORALMENTE PARA HACER PRUEBAS
      await axios.request(config)
        .then((response) => {
            const resultado = response.data["ZWM_CAUSAS_RECHAZO_V2_OUTPUT"];        
            if (resultado["Table_Output"]["TA_INFO"]!=null){
                const datos = (resultado["Table_Output"]["TA_INFO"]);
                const estructura: {ID:number; IDCAUSA: string; DESCRIPCION: string }[] = obtenerEstructura(datos);
                setCausasRechazo(estructura);
            }
            setLoading(false);
        })
        .catch((error) => {
            console.log("Error validando el usuario: ", error);
            setLoading(false);
        });
    } catch (error) {
        setLoading(false);
    }
  };


  const procesarLinea = async (im_cantidad_confirmada:number, im_cantidad_tiquete: number, im_status:string,im_bahia:string, im_matnr: string,
    im_guia:string, im_werks:string) =>{
    try{
      let data_procesada = JSON.stringify({
        ZWM_STATUS_LINEA_TARIMA_V2_INPUT: {
          "Import": {
            "IM_CANTIDAD_CONFIRMADA": im_cantidad_confirmada,
            "IM_CANTIDAD_TIQUETE": im_cantidad_tiquete,
            "IM_STATUS": im_status,
            "IM_BAHIA": im_bahia,
            "IM_MATNR": im_matnr,
            "IM_GUIA": im_guia,
            "IM_WERKS": im_werks,
          },
        },
      });

      const url = await `${RUTA}/ws_STATUS_LINEA_TARIMA_V2`;

      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: url,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
        },
        data: data_procesada,
      };

      axios.request(config)
        .then(response => {
          const resultado = response.data['ZWM_STATUS_LINEA_TARIMA_V2_OUTPUT'];
          if (resultado['Export']['EX_ERROR'] === null) {
            Alert.alert("Linea procesada","Se proceso correctamente")
            setLoading(false);
            return true;
          }
        })
        .catch(error => {
          console.log('TiquetesDetallesScreen, Error request: ', error);
          Alert.alert("Error",error);
          setLoading(false);
        });
    } catch (error) {
      setLoading(false);
      console.log('Error Procesando la linea', error);
    }
  };

  const CausasRechazo = (codigo:string, bahia:string, tiquete:string) => {
      const renderItem = (({ item }) => (
        <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
        <View style={{flexDirection:'row'}}>
            <Text style={{...styles.cellExGrde, color:'black', marginRight:10}}>{item.DESCRIPCION}</Text> 
            <Text style={styles.cellMed}>{item.IDCAUSA}</Text>
        </View>
        </TouchableOpacity>      
      ));

      // Función para mostrar un mensaje con el ID de la fila seleccionada
      const showRowTiquetesId = (causaSeleccionada) => {        
        if (causaSeleccionada){
          setIconColor('red'); 
          causaSeleccionada.estado = "Rechazado";
          setMiEstado({key:'R',value:'Rechazado', color:'red'});
          // setMiEstado({key:'R',value:'Rechazado', color:'red'});
          setCausaRechazoSelected(causaSeleccionada.DESCRIPCION);
          console.log('CAUSA RECHAZO SELECCIONADA', causaSeleccionada.DESCRIPCION);

          // setSelectedRow(causaSeleccionada);
          setModalCausaRechazoVisible(false);  
        }
      };    

      return (
      <View style={styles.container}>
          <ScrollView horizontal>  
          {/* Encabezado de la tabla */}
          <View style={{...styles.header, flexDirection:'row'}}>
            <Text style={{...styles.headerTextExGrde, color:'black'}}>Descripcion</Text>
            {/* <Text style={styles.headerTextMed}>Codigo</Text> */}
          </View>

          {/* Cuerpo de la tabla */}
          <FlatList
          style={{marginTop: 25}}
          data={causasRechazo}
          renderItem={item}
          keyExtractor={(item) => item.IDCAUSA}
          />
          </ScrollView>
      </View>
      );
  };

  const CausasRechazoModal = (codProducto:string, bahia:string, tiquete:string) => (
      <View style={{ height:500, marginTop:75, justifyContent: 'center', alignItems: 'center', backgroundColor:'#01a7e1'}}>
        <Text style={{...styles.cellExGrde, fontSize:20,marginTop:25, marginBottom:30}}>Causas de Rechazo:</Text>
        <View>
          {loading && <ActivityIndicator size="large" color="white" />}
          <CausasRechazo/>
        </View>
        <View>
        <TouchableOpacity onPress={() => setModalCausaRechazoVisible(false)}>
          <Text style={{...styles.botonCerrar, marginTop:2, marginBottom:10}}>Cerrar</Text>
          </TouchableOpacity>
        </View>        
      </View>
  );

  const showCausaRechazo = async (codProducto:string, bahia:string, tiquete:string) => {
    await getCausasRechazo();
    setModalCausaRechazoVisible(true);
    CausasRechazoModal(codProducto, bahia, tiquete);
  };

  const handleSelectCausa = (codigo:string, causa: string, guia: string) => {
    if (selectedProduct){
      console.log("selectedProduct",selectedProduct);
      //useTiqueteStore.getState().setCausaRechazo(guia, selectedProduct.BAHIA, selectedProduct.MATNR, codigo, causa);
      //useTarimaCbStore.getState().setCausaRechazo(guia, selectedProduct.BAHIA, selectedProduct.MATNR, codigo, causa);
      setCausaRechazo(guia, selectedProduct.BAHIA, selectedProduct.MATNR, codigo, causa);
    }
    setModalCausaRechazoVisible(false); // Cerrar el modal
  };

  return (
    <>
    <SectionList
      sections={groupedData}
      keyExtractor={(item) => item.MATNR}
      renderSectionHeader={({ section}) => {
        const uncheckedCount = section.data.filter((item) => !item.isSelected).length;
        return(
          <View>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => handleToggleSection(section.BAHIA)}
            >
              <Text style={styles.sectionTitle}>NUMERO DE BAHIA: {section.BAHIA}</Text>
              <Text style={styles.sectionTitle}>TOTAL UNIDADES DE PRODUCTO POR BAHIA: { parseFloat(section.totalCantidadConfirmada).toFixed(2)}</Text>
              <Text style={{ fontSize: 16, color: uncheckedCount===0 ? 'green' :'red'}}>LINEAS SIN PROCESAR: {uncheckedCount}
              </Text>
            </TouchableOpacity>
          </View>
        );
      }}
      renderItem={({ item, index, section }) => {
        const isLastItem = index === section.data.length - 1;
        const uncheckedCount = section.data.filter((item) => !item.isSelected).length; 
        return expandedSection === section.BAHIA ? ( // Mostrar solo si la sección está expandida
          <View style={styles.itemContainer}>
            <View style={{flexDirection:'row', flex:1, justifyContent:'space-around'}}>
              <Text style={{fontWeight:'bold', color:'white'}}>Estado: </Text>
              {/* <MyIcon name={item.isSelected ? 'checkmark-square-outline' : 'alert-triangle-outline'} color={item.isSelected ? 'green' : 'yellow'} /> */}              
              <MyIcon 
                name={
                  item.isSelected
                    ? (item.isSelected ? 'close-circle-outline' : 'checkmark-square-outline')
                    : 'alert-triangle-outline'
                }
                color={
                  item.isSelected
                    ? (item.isRechazada ? 'red' : 'green')
                    : 'yellow'
                }
              />
              <Text style={{fontWeight:'bold', color:'white', fontSize:16}}>Codigo: {parseInt(item.MATNR)}</Text>
            </View>
            <View>
              <Text style={{fontWeight:'bold', color:'white', fontSize:16}}>DESCRIPCION: {item.MAKTX}</Text>
              <Text style={{fontWeight:'bold', color:'white', fontSize:14}}>CANTIDAD ORIGINAL: {item.CANTIDAD.toFixed(2)}</Text>
              <Text style={{fontWeight:'bold', color:'white', fontSize:14}}>ALISTADO POR: {item.ENAME}</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'space-around'}}>
              <Button
                  style={{...styles.button, marginRight:20}}
                  status="success"
                  disabled={item.isSelected}
                  onPress={()=>{
                    confirmarProcesarLinea(item.CANTIDADCONFIRMADA, item.CANTIDAD, item.CODIGOCAUSARECHAZO, item.BAHIA, item.MATNR, item.GUIA, item.WERKS, item, 'A');
                  }}
              >
                  A
              </Button>
              <TextInput
                style={styles.input}
                defaultValue={item.CANTIDADCONFIRMADA.toFixed(2).toString()} // Cambiado a como estaba antes
                keyboardType="numeric"
                editable={false}
              />
              <Button
                style={{...styles.button, marginRight:20}} 
                status='warning'
                disabled={item.isSelected}
                onPress={async () => {
                  if (!item.isSelected){
                    confirmarIncidenteLinea(item.MATNR, item);
                    }
                  }
                }
                >
                  I
              </Button>
              <Button
                style={{...styles.button, marginRight:10}}
                status="danger"
                disabled={item.isSelected}
                onPress={()=>{
                  // indicar la causa de rechazo
                  confirmarProcesarLinea(item.CANTIDADCONFIRMADA, item.CANTIDAD, item.CODIGOCAUSARECHAZO, item.BAHIA, item.MATNR, item.GUIA, item.WERKS, item, 'R');
                }}
              >
                  R
              </Button>
            </View>
            <View>
              {item.CAUSARECHAZO && (
                <Text style={{ color: "yellow", fontWeight:"bold", marginTop:5 }}>
                  Observación: {item.CAUSARECHAZO}
                  Codigo: {item.CODIGOCAUSARECHAZO}
                </Text>
              )}

              {isLastItem && uncheckedCount === 0 && (
                <View style={{ alignItems: 'center', marginTop: 15 }}>
                  <Pressable
                    style={{
                      ...globalStyles.fabC,
                      width: 300,
                      marginTop: 15,
                      marginBottom: 0,
                    }}
                    onPress={() => procesarBahia(section.BAHIA.toString())}
                  >
                    <Text style={globalStyles.buttonText}>Procesar Bahia {section.BAHIA}</Text>
                  </Pressable>
                </View>
              )}
            </View>
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalCausaRechazoVisible}
              onRequestClose={() => setModalCausaRechazoVisible(false)}
            >
              {/* <CausasRechazoModal/> */}
              <View style={styles.modalContainer}>
                <FlatList
                  data={causasRechazo || []} // Lista de causas
                  keyExtractor={(item) => item.ID.toString()}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.option}
                      onPress={() => handleSelectCausa(item.IDCAUSA, item.DESCRIPCION, guia || '')}
                    >
                      <Text>{item.DESCRIPCION}</Text>
                    </TouchableOpacity>
                  )}
                />
                <Button style={{width: 280, backgroundColor:'red'}} onPress={() => {
                  setModalCausaRechazoVisible(false);
                }}>SALIR SIN SELECCIONAR INCIDENTE</Button>
              </View>
            </Modal>
          </View>
        ) : null;
      }}
    />
    </>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    padding: 10,
    backgroundColor: 'blue',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    color:'white',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'white',
  },
  itemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    color:'white',
    backgroundColor:'blue',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    marginTop: 5,
    width: 100,
    color:'white',
    fontSize:18,
    textAlign:'right',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  option: {
    padding: 15,
    backgroundColor: '#fff',
    marginVertical: 5,
    borderRadius: 5,
    width: '90%',
  },
  linkText: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
  cellPeq: {
    marginRight: 10,
    width: 50,
    color: 'white',
  },
  cellMed: {
    marginRight: 10,
    width: 75,
    color: 'white',
  },
  cellGrde: {
    marginRight: 10,
    width: 100,
    color: 'white',
  },
  cellExGrde: {
    marginRight: 10,
    width: 200,
    color: 'white',
  },  
});

export default TiquetesDetallesCBScreen;
