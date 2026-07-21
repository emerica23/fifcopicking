import axios from 'axios';
import React, { useEffect, useReducer, useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, Modal, TouchableOpacity, FlatList, ScrollView, ActivityIndicator, Alert } from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list'
import { AuthState, authReducer } from '../context/authReducer';
import { useTiqueteStore } from '../store/tiquete-store';
import { Card } from './Card';
// import { globalStyles } from '../config/theme/theme';
import { globalStyles } from '../presentation/theme/global.styles';
import { encode } from 'base-64';
import Config from "react-native-config";
import { validatePathConfig } from '@react-navigation/native';
import InputWithIcon from '../components/InputWithIcon';
import { FAB, Button, PaperProvider } from "react-native-paper";

import { err } from 'react-native-svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { MyIcon } from '../presentation/components/ui/MyIcon';

interface Estados {
    key: string
    value: string
    color: string
  }

interface DetalleItem {
id: string;
guia: string;
color: string;
cantidad: number;
codigoMaterial: string;
descripcion: string;
estado: string;
cantidadConfirmada:number;
werks: string;
bahia: string;
preparador: string;
reasignado: boolean;
}


interface Causa {
  MANDT: string;
  IDCAUSA: string;
  SEMAFORO: string;
  FECHA: string;
  HORA: string;
  TIPO_ERROR: string;
  DESCRIPCION: string;
  USUARIO: string;
}


const authInitialState: AuthState = {
    status: 'checking',
    token: null,
    estado: null,
    user: null,
    errorMessage: '',
    onLine: 'offline',
  };


interface CustomRowProps {
  item: {
    // color: miEstado && colors[miEstado] ? colors[miEstado] : 'yellow',
    bahia: string;
    color: colors[miEstado];
    estadoInicial: 'Pendiente';
    cantidad: number;
    cantidadConfirmada: number;
  };
  index: number;
}

const CustomRow: React.FC<CustomRowProps> = ({ item, index, calcularTotal }) => {
  const [miEstado, setMiEstado] = useState({key:'P',value:'Pendiente', color:'yellow'}); // estadoInicial es el estado inicial para cada fila
  const [selected, setSelected] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] = useState(false);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  const [causaRechazo, setCausaRechazo] = useState();
  const [causaRechazoSelected, setCausaRechazoSelected] = useState("");
  const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [loading, setLoading] = useState(false);
  
  const estadoActual = useTiqueteStore(state => state.estadoActual);
  const estadoNuevo = useTiqueteStore(state => state.estadoNuevo);  
  const changeCantidad = useTiqueteStore(state => state.changeCantidad);
  const lineasTiquete = useTiqueteStore(state => state.lineasTiquete);
  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete)

   
  const [iconColor, setIconColor] = useState('yellow');
  const [cantidad, setCantidad] = useState(item.cantidad.toString());
  const [cantidadOriginal, setCantidadOriginal] = useState(cantidad);
  const [dataDetalle, setDataDetalle] = useState([])
  const [elemento, setElemento] = useState(null)
  
  const [stock, setStock] = useState("");
  const inputRef = useRef(null);
  const [estadoTemporal, setEstadoTemporal] = useState<Estados | undefined>(undefined);
  const [seleccionCambiada, setSeleccionCambiada] = useState(false);

  const colors = {
    Pendiente: 'yellow',
    Aprobado: 'green',
    Rechazado:'red'
  };


  interface CustomRowProps {
    item: {
      // color: miEstado && colors[miEstado] ? colors[miEstado] : 'yellow',
      color: colors[miEstado];
      estadoInicial: 'Pendiente';
      cantidad: number
    };
    index: number;
  }

  useEffect(() =>{
    selectedTicket["estado"]=miEstado.value;
    selectedTicket["color"]=miEstado.color;
  },[miEstado])

  const updateCantidad = async (id, newCantidad: number) => {
    const dato = item
    console.log('ITEM:', item);
    console.log("Cambio la cantidad por: ", cantidad);
    item.cantidadConfirmada = cantidad;
    console.log('ITEM ACTUALIZADO:', item);

    console.log("ID",id);
    // changeLineasTiquete[id]["cantidad"] = newCantidad;
    if (item.estado==="Pendiente"){
      if (item.cantidad > cantidad) {
        const valorOriginal = item.cantidad;
        const mensaje = "La cantidad ingresada es menor. La cantidad actual es " + item.cantidad + " y usted ingresó " + cantidad;

        try {
          await new Promise((resolve, reject) => {
            Alert.alert('Confirmación', mensaje, [
              {
                text: 'Cancelar',
                onPress: () => { 
                  // Revertir el valor del control Input
                  if (inputRef.current) {
                    inputRef.current.setNativeProps({ text: valorOriginal.toString() });
                  }
                  // También actualizar el estado si es necesario
                  setCantidad(valorOriginal);
                  item.cantidad = valorOriginal;
                  reject("Operación cancelada");
                },
                style: 'cancel',
              },
              {
                text: 'Si', 
                onPress: () => { 
                  // Actualizar el valor del control Input
                  if (inputRef.current) {
                    inputRef.current.setNativeProps({ text: cantidad.toString() });
                  }
                  // Actualizar el estado si es necesario
                  setCantidad(cantidad);
                  resolve("Cantidad actualizada");
                }
              }
            ]);      
          });
        } catch (error) {
          console.log("Error CustomRow component", error);
        }
      }
    }
  };


  const procesarLinea = async (im_cantidad_confirmada:number, im_cantidad_tiquete: number, im_status:string,im_bahia:string, im_matnr: string,
    im_guia:string, im_werks:string) =>{
    try{
      let data = JSON.stringify({
        ZWM_STATUS_LINEA_TARIMA_V2_INPUT: {
          "Import": {
            "IM_CANTIDAD_CONFIRMADA": im_cantidad_confirmada,
            "IM_CANTIDAD_TIQUETE": im_cantidad_tiquete,            
            "IM_STATUS": im_status,
            "IM_BAHIA": im_bahia,
            "IM_MATNR": im_matnr,
            "IM_GUIA": im_guia,
            "IM_WERKS": im_werks
          }
        },
      });

      const url = await `${RUTA}/ws_STATUS_LINEA_TARIMA_V2`
      // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_STATUS_LINEA_TARIMA_V2'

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
      console.log("CONFIGURACION ",config);

      axios.request(config)
        .then(response => {
          const resultado = response.data['ZWM_STATUS_LINEA_TARIMA_V2_OUTPUT'];
          if (resultado['Export']['EX_ERROR'] === null) {
            Alert.alert("Linea procesada","Se proceso correctamente")
            return true;
          } else {
            dispatch({
              type: 'addError',
              payload: 'Información incorrecta',
            });
          }
          dispatch({
            type: 'loadPoolTiquetes',
            payload: {data: resultado['Export']['EX_ERROR_TXT']},
          });
          // await AsyncStorage.setItem('token', data.token);
          setLoading(false);
        })
        .catch(error => {
          console.log('CustomRowScreen, Error request: ', error);
          Alert.alert("Error",error);
          setLoading(false);
        });  
    } catch (error) {
      setLoading(false);
      console.log("Error Procesando la linea " , error);
      dispatch({
        type: 'addError',
        payload: error || 'Información incorrecta',
      });    
    }
    }


    const procesarTiquete = async (im_status:string,im_bahia:string, 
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
        
        const url = await `${RUTA}/ws_ZWM_CONFIRMA_TARIMA_V2`
        // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CONFIRMA_TARIMA_V2'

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
            if (resultado['Export']['EX_ERROR'] == null) {
              Alert.alert("Procesado", "Se proceso correctamente")
            } else {
              dispatch({
                type: 'addError',
                payload: 'Información incorrecta',
              });
            }
            dispatch({
              type: 'loadPoolTiquetes',
              payload: {data: resultado['Export']['EX_ERROR_TXT']},
            });
            // await AsyncStorage.setItem('token', data.token);
            setLoading(false);
          })
          .catch(error => {
            console.log('Error Procesando Tiquete: ', error);
            Alert.alert("Error", error);
            setLoading(false);
          });  
        } catch (error) {
          setLoading(false);
          console.log("Error CustomRow" , error);
          Alert.alert("Error", error);
          dispatch({
            type: 'addError',
            payload: error || 'Información incorrecta',
          });    
        }
      }

      
  function obtenerEstructura(datos: Causa[]): {ID: number;  IDCAUSA: string; DESCRIPCION: string }[] {    
    return datos.map((item,index) => ({
        ID: index,
        IDCAUSA: item.IDCAUSA,
        DESCRIPCION: item.DESCRIPCION
    }));
    }  


    const getCausasRechazo = async () => {
        setLoading(true);
        try{

          const url = await `${RUTA}/ws_ZWM_CAUSAS_RECHAZO_V2`
          // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CAUSAS_RECHAZO_V2'
          
          let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: url,
            headers: { 
              'Content-Type': 'application/json', 
              'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
            }            
        };
                    
            await axios.request(config)
            .then((response) => {
                const resultado = response.data["ZWM_CAUSAS_RECHAZO_V2_OUTPUT"];        
                if (resultado["Table_Output"]["TA_INFO"]!=null){
                    const datos = (resultado["Table_Output"]["TA_INFO"])
                    const estructura: {ID:number; IDCAUSA: string; DESCRIPCION: string }[] = obtenerEstructura(datos);
                    setCausaRechazo(estructura);
                }else{
                dispatch({
                    type: 'addError',
                    payload: 'Información incorrecta',
                });
                }
                dispatch({
                type: 'loadCausasRechazo',
                payload: {data: resultado["Table_Output"]["TA_INFO"]},
                });
                // await AsyncStorage.setItem('token', data.token);
                setLoading(false);
            })
            .catch((error) => {
                console.log("Error validando el usuario: ", error);
                setLoading(false);
            });
        } catch (error) {
            setLoading(false);
            dispatch({
                type: 'addError',
                payload: error.message || 'Información incorrecta',
            });
        }
    }

    const CausasRechazo = () => {
        // Renderizar cada fila de la tabla
        console.log("CausasRechazo en componente CustomRow");
        console.log(item);

        const renderItem = ({ item }) => (
          <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
          <View style={styles.row}>
              <Text style={styles.cellExGrde}>{item.DESCRIPCION}</Text> 
              <Text style={styles.cellMed}>{item.IDCAUSA}</Text>
          </View>
          </TouchableOpacity>      
        );
    
        // Función para mostrar un mensaje con el ID de la fila seleccionada
        const showRowTiquetesId = (causaSeleccionada) => {
          if (causaSeleccionada){
            setIconColor('red'); 
            item.estado = "Rechazado";
            setMiEstado({key:'R',value:'Rechazado', color:'red'});
            // setMiEstado({key:'R',value:'Rechazado', color:'red'});
            setCausaRechazoSelected(causaSeleccionada.DESCRIPCION);
            procesarLinea(item.cantidadConfirmada, item.cantidad, causaSeleccionada.IDCAUSA, item.bahia, item.codigoMaterial, item.guia,item.werks);
            
            procesarTiquete('2',item.bahia,item.preparador,item.guia, "S",item.werks)
            // setSelectedRow(causaSeleccionada);
            setModalCausaRechazoVisible(false);  
          }

        };    

        return (
        <View style={styles.container}>
            <ScrollView horizontal>  
            {/* Encabezado de la tabla */}
            <View style={styles.header}>
            <Text style={styles.headerTextExGrde}>Descripcion</Text>
            <Text style={styles.headerTextMed}>Codigo</Text>
            </View>

            {/* Cuerpo de la tabla */}
            <FlatList
            style={{marginTop: 25}}
            data={causaRechazo}
            renderItem={renderItem}
            keyExtractor={(item) => item.IDCAUSA}
            />
            </ScrollView>
        </View>
        );
    };

    const CausasRechazoModal = () => (
        <View style={{ flex: 1, marginTop:20, justifyContent: 'center', alignItems: 'center', backgroundColor:'#01a7e1'}}>
        <Text style={{...styles.cellExGrde, fontSize:20}}>Causas de Rechazo:</Text>
        {/* {loading && <ActivityIndicator size="large" color="#ffffff" />} */}
        <CausasRechazo/>
        <TouchableOpacity onPress={() => setModalCausaRechazoVisible(false)}>
          <Text style={{...styles.botonCerrar, marginTop:10, marginBottom:10}}>Cerrar</Text>
        </TouchableOpacity>
        </View>
  );

  const estados: Estados[] = [
    {value: 'Pendiente', key: 'P', color: 'yellow'},
    {value: 'Rechazado', key: 'R', color: 'red'},
    {value: 'Aprobado', key: 'A', color: 'green'},
  ]


    //   console.log("Componentes ",item);
    const showCausaRechazo = async () => {
        await getCausasRechazo();
        // console.log({causaRechazo})
        setModalCausaRechazoVisible(true);
    };

    const handleInputStock = (text) => {
      // Comprobar que solo se ingresen números enteros
      if (/^\d*$/.test(text)) {
        setStock(text);
      }
    };
  
  const cancelarProceso = () =>{
    setIconColor('yellow');
    setMiEstado({key: 'P', value: 'Pendiente' });            
  }


    
  const procesarTiqueteDemo = (im_status:string,im_bahia:string, 
    im_preparador:string, im_guia:string, im_picking:string, im_werks:string) =>{
      setIconColor('green');
      Alert.alert("Proceso terminado!","Se proceso la linea");
    }
      
    const handleAprobacion = (item:DetalleItem) => {   
      if (item){
        const mensaje = "Desea procesar esta linea?"
        console.log("ITEM QUE SE VA A PROCESAR", item);
        const im_status = ""
        const im_bahia = ""
        const im_preparador = ""
        const im_guia = ""
        const im_picking = "" 
        const im_werks = ""
        try {               
          const respuesta = Alert.alert('Confirmación', mensaje, [
                            {
                              text: 'NO',
                              onPress: () => {
                                item.estado = "Pendiente";
                                setMiEstado({key:'P',value:'Pendiente', color:'yellow'});
                                cancelarProceso();
                              },                                
                              style: 'cancel',
                            },
                            {
                              text: 'SI', onPress: () => {
                                setEstadoTemporal(item);
                                // setMiEstado(item);
                                // setSeleccionCambiada(true);
                                console.log("DATOS DEL ITEM ", item);
                                // confirmarSeleccion();
                                setIconColor('green');
                                item.estado="Aprobado";
                                setMiEstado({key:'A',value:'Aprovado', color:'green'});
                                // procesarLinea(item.estado, item.bahia, item.codigoMaterial, item.guia,item.werks);
                                procesarLinea(item.cantidadConfirmada, item.cantidad, '0001', item.bahia, item.codigoMaterial, item.guia,item.werks);
                                procesarTiquete('3',item.bahia,item.preparador,item.guia, 'S',item.werks);
                                }
                            },
                          ]);      
        } catch (error) {
          console.log("Error AsignacionAutomaticaScreen" , error);
        }  
      } else{
          console.log("Item es undefined")
      }
    };

  const handleRechazo = async (item:DetalleItem) => {   
    if (item){
      setLoading(true);
      await showCausaRechazo();
      console.log("handleRechazo CAUSARECHAZO ................", causaRechazoSelected);
      console.log("ITEM RECIBIDO ", item);
      if (causaRechazoSelected != ''){
        setIconColor('red'); 
        item.estado = "Rechazado";
        setMiEstado({key:'R',value:'Rechazado', color:'red'});
      }else{
        item.estado = "Pendiente";
        setMiEstado({key:'P',value:'Pendiente', color:'yellow'});
      }
      setLoading(false);
    } else{
      // item.estado = "Pendiente";
      // setMiEstado({key:'P',value:'Pendiente', color:'yellow'});
      console.log("Item es undefined")
    }

  }

    // Función para confirmar la selección
    const confirmarSeleccion = () => {
        if (estadoTemporal) {
            setMiEstado(estadoTemporal); // Actualizar el estado principal con la selección temporal
        }
    };

  return (
    <View style={styles.container}>
        <View flexDirection='column'>
          <View flexDirection="row">
            <Text style={{...globalStyles.cellMed }}>
              <MyIcon name='radio-button-on' color={iconColor} />
            </Text>
            
            {/* <Icon
              style={{...styles.cellPeq, color: iconColor }}
              name="radio-button-on-outline"
              size={20}
            /> */}
            <Text style={styles.cellExGrde}>{item.descripcion}</Text>
            <Text style={{...styles.cellGrde, textAlign:'left'}}>{item.codigoMaterial}</Text>
            <Text style={{...styles.cellPeq, textAlign:'left'}}>{item.bahia}</Text>
            <Text style={styles.cellExGrde}>{causaRechazoSelected}</Text>            
          </View>
          <View flexDirection="row" alignItems="center">
              <Button 
                buttonColor='green'
                mode='contained' 
                onPress={() => {
                    if (item.estado === "Pendiente"){
                      handleAprobacion(item)
                    }
                  }
                }
                >                       
                A
              </Button>
              <View>
                <Text style={styles.headerTextMed}>Cantidad</Text>
                <TextInput
                  ref={inputRef}
                  style={{...globalStyles.input, width:70, textAlign:'right'}}
                  keyboardType='number-pad'
                  defaultValue={item.cantidad.toString()}
                  autoCorrect={false}
                  maxLength={6}
                  // onChangeText={setCantidad}
                  onChangeText={text => setCantidad(text)}
                  // onBlur={updateCantidad}
                  editable={item.estado === 'Pendiente' ? true : false}
                  onBlur={()=> updateCantidad(item.id,cantidad)}
                  onFocus={(event)=> {event.target.select}}
                  value={cantidad}
                  />
                </View>
              <Button 
                buttonColor='red'
                mode="contained-tonal" 
                onPress={async () => {
                  console.log("ESTADO.........." , item.estado);
                  if (item.estado === "Pendiente"){
                    setLoading(true);
                    setSelectedTicket(item);
                    await handleRechazo(item)
                    setLoading(false);
                    }
                  }
                }
                >    
                R
              </Button>
            </View>
        </View>
      <Modal
          animationType="slide"
          transparent={true}          
          visible={modalCausaRechazoVisible}
          onRequestClose={() => setModalCausaRechazoVisible(false)}
        >
          <CausasRechazoModal/>
        </Modal>        

    </View>
  );
};
const styles = StyleSheet.create({
    container2: {
      flex: 1,
      margin: 10,
    },
    container: { flex: 1, padding: 5, paddingTop: 5, backgroundColor: '#011b56' },
    header: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
      paddingBottom: 10,
      marginBottom: 10,
      width:1
    },
    headerTextPeq: {
      fontWeight: 'bold',
      marginRight: 20,
      width:50,
      color:'white'
    },
    headerTextMed: {
      fontWeight: 'bold',
      marginRight: 20,
      width:75,
      color:'white'
    },
    headerTextGrde: {
      fontWeight: 'bold',
      marginRight: 20,
      width:100,
      color:'white'
    },
    headerTextExGrde: {
      fontWeight: 'bold',
      marginRight: 20,
      width:150,
      color:'white'
    },
    row: {
      flexDirection: 'row',
      marginBottom: 5,
    },
    cellPeq: {
      marginRight: 20,
      width:50,
      color:'white'
    },
    cellMed: {
      marginRight: 20,
      width:75,
      color:'white'
    },
    cellCantidad: {
        marginRight: 20,
        marginLeft:5,
        width:75,
        color:'white',
        backgroundColor:'grey',
        textAlign:'center'
      },  
    cellGrde: {
      marginRight: 20,
      width:100,
      color:'white'
    },
    cellExGrde: {
      marginRight: 20,
      width:200,
      color:'white'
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
      color:'white',
      width:200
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
      color:'white',
      width:120,
      marginTop:10
      },
    modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    },  
    input: {
      fontFamily: 'Inter-Regular',
      height: 20,
      width: 100,
      marginLeft: 5,
      color: 'white',
    },
  
  });

export default CustomRow;
