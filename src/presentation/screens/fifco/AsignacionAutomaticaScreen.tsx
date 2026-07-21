import {StackScreenProps} from '@react-navigation/stack';
import React, { useCallback, useEffect, useState } from 'react';
import { Modal, Text, View, FlatList, ImageBackground, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import {EntradaValores} from '../components/EntradaValores';
import axios from 'axios';
import CustomRow from '../../../components/CustomRow';
import { FAB } from "react-native-paper";
import { globalStyles } from '../../../presentation/theme/global.styles';
import { TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { encode } from 'base-64';
import { useTiqueteStore } from '../../../store/tiquete-store';
import { DetalleItem, Estados, ITiquete, InfoItem } from '../interfaces/appInterfaces';
import Config from 'react-native-config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { MyIcon } from '../../components/ui/MyIcon';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';
import { useTarimaStore } from '../../store/auth/tarimasStore';
import { useShallow } from 'zustand/react/shallow';
import { useFocusEffect } from '@react-navigation/native';
import { RefreshControl } from 'react-native-gesture-handler';


interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

const authInitialState: AuthState = {
  status: 'checking',
  token: null,
  estado: null,
  user: null,
  errorMessage: '',
  onLine: 'offline',
};


export const AsignacionAutomaticaScreen = ({navigation}: Props) => {
  const [loading, setLoading] = useState(false);
  const [listData, setListData] = useState([]); // Estado local para los datos de la FlatList
  const loadCamiones = useTarimaStore(useShallow( state => state.loadCamiones));
  const camiones = useTarimaStore(useShallow(state => state.camiones));
  const getTotalUnidades = useTarimaStore(state => state.getTotalUnidades);
  const { getDetallesPorGuia } = useTarimaStore();

  const estadoActual = useTiqueteStore(state => state.estadoActual);
  const estadoNuevo = useTiqueteStore(state => state.estadoNuevo);  
  const cantidadStore = useTiqueteStore(state => state.cantidad);
  const lineasTiquete = useTiqueteStore(state => state.lineasTiquete);
  const usuario = useTiqueteStore(state => state.usuario);

  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete)
  const changeCantidad = useTiqueteStore(state => state.changeCantidad);
  const [jsonData, setJsonData] = useState(null);

  useEffect(() => {
    navigation.setOptions({ headerShown: false });      
  }, []);

  useFocusEffect(  
    useCallback(() => {
      try{
        const cargarDatos = async () =>{
          setLoading(true);
          setListData([]);
          setSelectedRow(null);
          const userName = await StorageAdapter.getItem('userId');
          await loadCamiones(userName);
          setListData(camiones);
          console.log('CAMIONES',camiones);
          if (!camiones){
            Alert.alert("Advertencia","No hay datos que mostrar!")
          }
          setLoading(false);
        }    
        cargarDatos();
        
      }catch (error){
        Alert.alert("Error cargando los tiquetes", error);
      }
      // Lógica para cargar los datos
    }
    , [loadCamiones]) // El array vacío asegura que se ejecute cada vez que se vuelve a la pantalla
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] =
    useState(false);
  const [selectedTicket, setSelectedTicket] = useState('');
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  let [totalCantidad, setTotalCantidad] = useState(0);
  // const [miEstado, setMiEstado] = useState<Estados>();
  const [miAuxiliar, setMiAuxiliar] = useState<IAuxiliar>();
  const [dropdownValue, setDropdownValue] = useState(null);
  const [forceRerender, setForceRerender] = useState(false);
  const [selected, setSelected] = useState('');
  const [selectedEstado, setSelectedEstado] = useState(null);
  const [cantidad, setCantidad] = useState(0);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [causaRechazo, setCausaRechazo] = useState(null);
  const [poolTiquetes, setPoolTiquetes] = useState(null);
  const [selectedEstadoBoleta, setEstadoBoleta] = useState('');
  const [total, setTotal] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filterDataByGuia = (guia: string) => {
    const dataDetalle = getDetallesPorGuia(guia);
    const dataDetalleFiltrado = dataDetalle.filter(item => item.guia === guia);

    return dataDetalleFiltrado;
  };

  
  const procesarTiquete =async (im_status:string,im_bahia:string, 
    im_preparador:string, im_guia:string, im_picking:string, im_werks:string) =>{
    try{

      let data = JSON.stringify({
        ZWM_CONFIRMA_TARIMA_V2_NPUT: {
          "Import": {
            "IM_STATUS": im_status,
            "IM_BAHIA": im_bahia,
            "IM_PREPARADOR": im_preparador,
            "IM_GUIA": im_guia,
            "IM_PICKING": im_picking,
            "IM_WERKS": im_werks
          }
        },
      });


      const url = RUTA + '/ws_ZWM_CONFIRMA_TARIMA_V2'

      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: url,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
        },
        data: data,
      };

      axios.request(config)
        .then(response => {
          // VERIFICAR LA RESPUESTA DE ESTE ENDPOINT
          const resultado = response.data['ZWM_CONFIRMA_TARIMA_V2_OUTPUT'];
          if (resultado['Table_Output']['TA_INFO'] != null) {
            const datos = resultado['Table_Output']['TA_INFO'];
          } else {
            dispatch({
              type: 'addError',
              payload: 'Información incorrecta',
            });
          }
          dispatch({
            type: 'loadPoolTiquetes',
            payload: {data: resultado['Table_Output']['TA_INFO']},
          });
          // await AsyncStorage.setItem('token', data.token);
          setLoading(false);
        })
        .catch(error => {
          console.log('AsignacionAutomaticaScreen, Error validando el usuario: ', error);
          setLoading(false);
        });  
      } catch (error) {
        setLoading(false);
        console.log("Error AsignacionAutomaticaScreen" , error);
        dispatch({
          type: 'addError',
          payload: error || 'Información incorrecta',
        });    
      }
    }

  const confirmarProcesarTiquete = (im_status:string,im_bahia:string, 
    im_preparador:string, im_guia:string, im_picking:string, im_werks:string) => {
    // setLoading(true);
    console.log(selectedTicket);
    const mensaje: string="Desea procesar el tiquete seleccionado?";
    try {    
      const respuesta = Alert.alert('Confirmación', mensaje, [
                        {
                          text: 'Cancelar',
                          onPress: () => console.log('Cancelo el proceso'),
                          style: 'cancel',
                        },
                        {text: 'Si', onPress: () => procesarTiquete(im_status,im_bahia,im_preparador, im_guia, im_picking, im_werks)},
                      ]);      
    } catch (error) {
      console.log("Error AsignacionAutomaticaScree" , error);
    }
  };

  const Separator = () => (
    <View
      style={{
        height: 1,
        width: '100%',
        backgroundColor: '#CED0CE',
      }}
    />
  );

  const TicketModal = () => (
    <View
      style={{
        flex: 1,
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#01a7e1',
      }}>
      <Text style={{...styles.cellExGrde, fontSize: 20}}>
        Número de Tiquete: {selectedTicket}
      </Text>
      {/* Puedes agregar más información aquí */}
      <TableDetail/>
    </View>    
  );

  const sumarizarTotal = (detalle: DetalleItem[]) => {
    const sumaTotal = detalle.reduce(
      (totalCantidad, currentItem) => totalCantidad + currentItem.cantidad,
      0,
    );
    return sumaTotal;
  };

  const calcularTotal = (listaCantidades, campoSumar) => {
    setTotalCantidad(0);
    let pTotal = 0;
    for (let i=0; i <listaCantidades.length;i++){
      pTotal = pTotal+listaCantidades[i][campoSumar];
    }
    setTotalCantidad(pTotal);
  
  };

  const showProductos = (item: DetalleItem) => {
    if (item){
      setSelectedTicket(item.guia);
      const filtered = filterDataByGuia(item.guia);
      console.log("Detalle de Tiquete: ", filtered);
      setFilteredData(filtered);
      changeLineasTiquete(filtered);    
      setModalVisible(true);
    } else {
      Alert.alert("Error", "Debe seleccionar un tiquete!")
    }
  };

  const cambiarTiquete = () => {
    console.log(selected);
    if (selected === 'Rechazado') {
      console.log('FUE RECHAZADO');
      // showCausaRechazo();
    } else if (selected === 'Aprobado') {
      //TODO: mostrar confirmacion de aprobacion
      // llamar a las funciones STATUS_LINEA_TARIMA y ZWM_CONFIRMAR_TARIMA
      // enviar cantidad_tiquete y cantidad_confirmada
      console.log('FUE APROBADO');
  
    } else {
      console.log('PENDIENTE');
    }
  };

  // Callback function to update the Dropdown value
  const updateDropdownValue = (selectedValue: Estados) => {
    setSelectedEstado(selectedValue);
    setDropdownValue(selectedValue); // Update the Dropdown value
  };

  const TablaTiquetes = () => {
    const renderItem = ({item}) => (
      <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
        <View style={styles.row}>
          <Text style={styles.cellPeq}>{item.id}</Text>
          <Text style={{...globalStyles.cellMed }}>
              <MyIcon name='radio-button-on' color={item.color} />
              {/* <MyIcon name={aplicado ? 'checkmark-square-outline' : 'alert-triangle-outline'} color={aplicado ? 'green' : item.color} /> */}
            </Text>
          <Text style={styles.cellPeq}>{item.cam}</Text>
          <Text style={styles.cellPeq}>{item.zona}</Text>
          <Text style={styles.cellMed}>{item.tpTarima}</Text>
          <Text style={styles.cellPeq}>{item.mj}</Text>
          <Text style={styles.cellGrde}>{item.guia}</Text>
          <Text style={styles.cellExGrde}>{item.responsable}</Text>
          <Text style={styles.cellPeq}>{item.viajes}</Text>
          <Text style={styles.cellMed}>{item.estado}</Text>
        </View>
      </TouchableOpacity>
    );

    // Función para mostrar un mensaje con el ID de la fila seleccionada
    const showRowTiquetesId = item => {
      console.log('Item: ', item);
      setSelectedRow(item);
      setSelectedTicket(item.guia);
      setSelected({key: item.id, value: item.responsable});
      setMiAuxiliar({key: item.id, value: item.responsable}); // Update selected value for SelectList
      // const estadoEncontrado = buscarEstadoPorValor(item.estado);
      // console.log('Estado encontrado: ', estadoEncontrado);
      // setMiEstado(estadoEncontrado);
    };

    return (

      <View style={styles.container}>
        {loading ? (<ActivityIndicator size="large" color="#ffffff" />)
        :(
          <ScrollView horizontal>
          {/* Encabezado de la tabla */}
          <View style={styles.header}>
            <Text style={styles.headerTextPeq}>ID</Text>
            <Text style={styles.headerTextPeq}>Est</Text>
            <Text style={styles.headerTextPeq}>CAM</Text>
            <Text style={styles.headerTextPeq}>ZONA</Text>
            <Text style={styles.headerTextMed}>TpTarima</Text>
            <Text style={styles.headerTextPeq}>MJ</Text>
            <Text style={styles.headerTextGrde}>GUIA</Text>
            <Text style={styles.headerTextExGrde}>RESPONSABLE</Text>
            <Text style={styles.headerTextPeq}>VIAJES</Text>
            <Text style={styles.headerTextMed}>ESTADO</Text>
          </View>
          {/* Cuerpo de la tabla */}
          <FlatList
            style={{marginTop: 30}}
            data={listData}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </ScrollView>
        )}
      </View>
    );
  };


  const TableDetail = () => {
    //Tabla del detalle del tiquete
    return (
      <View style={styles.container}>
        <ScrollView horizontal>
          {/* Encabezado de la tabla */}
          <View style={styles.header}>

            <Text style={styles.headerTextPeq}>Estd.</Text>
            {/* <Text style={styles.headerTextExGrde}>Nuevo Est.</Text> */}
            {/* <Text style={styles.headerTextMed}>Cantidad</Text> */}
            {/* <Text style={{...styles.headerTextMed, height:100}}>Cod Producto</Text> */}
            <Text style={styles.headerTextExGrde}>Descripcion</Text>
            <Text style={styles.headerTextGrde}>Codigo</Text>
            <Text style={styles.headerTextExGrde}>Rechazado por</Text>
          </View>
          {/* Cuerpo de la tabla */}
          <FlatList
            style={{marginTop: 15, marginBottom:5}}
            data={filterDataByGuia(selectedTicket)}
            renderItem={({item, index}) => (
              <CustomRow item={item} index={index}  calcularTotal={calcularTotal}/>
            )}
            keyExtractor={(item, index) => index.toString()} // Utiliza un identificador único para cada fila
          />
        </ScrollView>
        <View
          style={{            
            marginTop: 5,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#01a7e1',
          }}>
          <Text
            style={{color: 'white', fontSize: 20, marginTop: 5, marginBottom: 55, alignSelf:'center'}}>
            CANTIDAD TOTAL: {totalCantidad}
          </Text>
        </View>    

        <FAB 
          style={globalStyles.fab}
          onPress={() => setModalVisible(false)}
          label='CERRAR'        
        />    

      </View>
    );
  };

  return (
    <View style={globalStyles.container}>
      <TablaTiquetes />
      {selectedRow && (
        <View style={styles.container}>
          {/* Aquí puedes mostrar la información de la fila seleccionada en otra FlatList o cualquier otro componente */}
          <FlatList
            data={[selectedRow]} // Puedes ajustar los datos según tu estructura de datos
            renderItem={({item}) => (
              <View>
                <View flexDirection="row" alignItems="center">
                  <Text
                    style={{
                      ...styles.cellExGrde,
                      backgroundColor: item.color,
                      color: 'black',
                      fontSize: 20,
                    }}>
                    Tiquete #: {item.guia}
                  </Text>
                  <Text style={styles.cellExGrde}>Viaje: {item.viaje}</Text>
                </View>
                <View style={styles.container2}>
                  <Text style={styles.cellExGrde}>Auxiliar preparo: </Text>
                  <Text style={styles.cellExGrde}>{item.responsable}</Text>
                </View>
                <View flexDirection="row" alignItems="center">
                  <Text style={styles.cellGrde}>
                    Tipo Tarima: {item.tipoTarima}
                  </Text>
                  <Text style={{...styles.cellPeq, color: 'white'}}>
                    Estado:{' '}
                  </Text>
                  <Text
                    style={{
                      ...styles.cellExGrde,
                      backgroundColor: item.color,
                      color: 'black',
                      fontSize: 20,
                    }}>
                    {item.estado?undefined:'Pendiente'}
                  </Text>
                </View>

                {/* Agrega más campos según tu estructura de datos */}
              </View>
            )}
            keyExtractor={item => item.id}
          />
          {/* Modal */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}>
            <TicketModal />
          </Modal>
          {/* Modal de Causas de Rechazo */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalCausaRechazoVisible}
            onRequestClose={() => setModalCausaRechazoVisible(false)}>
            {/* <CausasRechazoModal /> */}
          </Modal>
        </View>
      )}
        <FAB
          style={globalStyles.fab}
          onPress={()=> showProductos(selectedRow)}
          label='CHEQUEO DE GUIA'
        />
    </View>
  );
};
const styles = StyleSheet.create({
  container2: {
    flex: 1,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width:200
  },
  container: {flex: 1, padding: 5, paddingTop: 5, backgroundColor: '#011b56'},
  header: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
    marginBottom: 5,
    width: 1,
  },
  headerTextPeq: {
    fontWeight: 'bold',
    marginRight: 10,
    width: 50,
    color: 'white',
  },
  headerTextMed: {
    fontWeight: 'bold',
    marginRight: 10,
    width: 75,
    color: 'white',
    height:100
  },
  headerTextGrde: {
    fontWeight: 'bold',
    marginRight: 10,
    width: 100,
    color: 'white',
  },
  headerTextExGrde: {
    fontWeight: 'bold',
    marginRight: 10,
    width: 150,
    color: 'white',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 5,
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
  botonTiquete: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: 'silver',
    backgroundColor: '#01a7e1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
    textAlign: 'center',
    alignItems: 'center',
    color: 'white',
    width: 200,
  },
  botonCerrar: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: 'silver',
    backgroundColor: '#01a7e1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 100,
    textAlign: 'center',
    alignItems: 'center',
    color: 'white',
    width: 120,
    marginTop: 10,
  },
  background: {
    flex: 1,    
    justifyContent: 'center',
    resizeMode:"stretch"
  }  
});

