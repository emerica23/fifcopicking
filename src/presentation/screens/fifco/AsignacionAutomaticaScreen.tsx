import {StackScreenProps} from '@react-navigation/stack';
import React, {
  useContext,
  useEffect,
  useState,
  useReducer,
  Component,
} from 'react';
import {
  Modal,
  Text,
  TextInput,
  View,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Alert,
  Keyboard,
  Pressable,
    ActivityIndicator,
} from 'react-native';

import {ProductsStackParams} from '../navigator/ProductsNavigator';
import {SelectList} from 'react-native-dropdown-select-list';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import {EntradaValores} from '../components/EntradaValores';
import axios from 'axios';
// import {AuthState, authReducer} from '../context/authReducer';
import CustomRow from '../../../components/CustomRow';
import { FAB } from "react-native-paper";
import { WhiteLogo } from '../components/WhiteLogo';
import { globalStyles } from '../../../presentation/theme/global.styles';
import { TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { encode } from 'base-64';
import { useTiqueteStore } from '../../../store/tiquete-store';
import { DetalleItem, Estados, ITiquete, InfoItem } from '../interfaces/appInterfaces';
import Config from 'react-native-config';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { err } from 'react-native-svg';
import { USUARIO, CLAVE, RUTA } from "@env";
import { MyIcon } from '../../components/ui/MyIcon';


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


export const AsignacionAutomaticaScreen = ({navigation, route}: Props) => {
  const [loading, setLoading] = useState(false);

  // const {nomUsuario} = route.params;
  // const [state, dispatch] = useReducer(authReducer, authInitialState);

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
    getPoolTiquetes();

  }, []);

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
  const [dataDetalle, setDataDetalle] = useState([])


  const filterDataByGuia = (guia: string) => {
    const detalleTiquete = dataDetalle.filter(item => item.guia === guia);
    // changeLineasTiquete(detalleTiquete);    
    //return lineasTiquete;
    return detalleTiquete;
  };

  function obtenerEstructura(datos: ITiquete[]){
    // Creamos un objeto para almacenar los datos maestros y detalles    
    let detalle = [];
    let maestro = [];
    let indice = 1;
    let indiceDetalle = 1;
    let guia = ""
    datos.forEach((item: InfoItem) => {
      if (guia!=item.GUIA) {
        maestro.push(
        {
          id: indice,
          color: 'yellow',
          cam: item.CAMION,
          zona: item.ZONA,
          tpTarima: item.TIPO_TARIMA,
          bahia:item.BAHIA,
          werks: item.WERKS,
          lgnum: item.LGNUM,
          tpTarima: "",
          mj: item.RUTA,
          guia: item.GUIA,
          responsable: item.ENAME,
          viajes: item.VIAJE,
          estado: item.STATUS_LINEA
        });
        guia = item.GUIA;
        indice +=1;
      }
      let cantidad = 0;
      if (item.CANTIDAD<1){
        cantidad = item.CANTIDAD*100;
      }else{
        cantidad = item.CANTIDAD;
      }
      detalle.push({
        id:indiceDetalle,
        guia: item.GUIA,
        color: 'yellow',
        cantidad: cantidad,
        codigoMaterial: parseInt(item.MATNR),
        descripcion: item.MAKTX,
        cantidadConfirmada: cantidad,
        estado:'Pendiente',
        bahia: item.BAHIA,
        werks: item.WERKS
      })
      indiceDetalle +=1;
    });
    changeLineasTiquete= detalle;
    calcularTotal(changeLineasTiquete,"cantidadConfirmada");
    return {"maestro":maestro,"detalle":detalle};
  }
 

  const getPoolTiquetes = async() => {
    setLoading(true);
      try {
          let data = JSON.stringify({
            ZWM_SOLICITA_TARIMAS_V2_INPUT: {
              Import: {
                IM_PERSNR: '00000769',
              },
            },
          });
    
        // const usuarioServicio= await AsyncStorage.getItem('usuarioSap');  
        // const claveServicio = await AsyncStorage.getItem('claveSap');   
          const usuarioServicio = USUARIO;
          const claveServicio = CLAVE;
        
        const url = RUTA+'/ws_ZWM_SOLICITA_TARIMAS_V2'
        // url: 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_SOLICITA_TARIMAS_V2',

        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: url,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${encode(`${usuarioServicio}:${claveServicio}`)}`,
          },
          data: data,
        };

        setLoading(true);
        axios.request(config)
          .then(response => {
            const resultado = response.data['ZWM_SOLICITA_TARIMAS_V2_OUTPUT'];
            if (resultado['Export']['EX_ERROR'] ===null){
              const datos = resultado['Table_Output']['TA_INFO'];
              const estructura: {
                ID: number;
                ESTATUS: string;
                CAMION: string;
                Zona: string;
                Bahia: string;
                tipoTarima: string;
                Mj: string;
                Guia: string;
                Responsable: string;
                Viajes: string;
                Estado: string;
              }[] = obtenerEstructura(datos);
              console.log("ESTRUCTURA", estructura['maestro']);            
              setPoolTiquetes(estructura['maestro']);
              setDataDetalle(estructura['detalle']);
              setLoading(false);
            } else {
              Alert.alert("Atención","No se encontraron tiquetes para el usuario actual")
              setLoading(false);

              // dispatch({
              //   type: 'addError',
              //   payload: 'Información incorrecta',
              // });
            }
            // dispatch({
            //   type: 'loadPoolTiquetes',
            //   payload: {data: resultado['Table_Output']['TA_INFO']},
            // });
            // await AsyncStorage.setItem('token', data.token);
            // setLoading(false);
          })        
          .catch(error => {
            Alert.alert("No hay datos para mostrar");
            console.log('AsignacionAutomaticaScreen, Error validando el usuario: ', error);
            setLoading(false);
          });
      } catch (error) {
        setLoading(false);
        console.log("Error AsignacionAutomaticaScree" , error);
        // dispatch({
        //   type: 'addError',
        //   payload: error || 'Información incorrecta',
        // });
      }  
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

      // const usuarioServicio= await AsyncStorage.getItem('usuarioSap');  
      // const claveServicio = await AsyncStorage.getItem('claveSap');   
      const usuarioServicio = USUARIO
      const claveServicio = CLAVE

      const url = RUTA+'/ws_ZWM_CONFIRMA_TARIMA_V2'
      // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CONFIRMA_TARIMA_V2',

      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: url,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${encode(`${usuarioServicio}:${claveServicio}`)}`,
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
        console.log("Error AsignacionAutomaticaScree" , error);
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
      <TableDetail />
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

    // function buscarEstadoPorValor(valor: string): Estados | undefined {
    //   return estados.find(estado => estado.value === valor);
    // }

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
        {loading && <ActivityIndicator size="large" color="#ffffff" />}
        <ImageBackground
          source={require('../../../assets/FifcoBackground2.png')}
          resizeMode="contain"
          style={styles.background}
          >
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
            // data={data}
            data={poolTiquetes}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </ScrollView>
        </ImageBackground>        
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
            <Text style={styles.headerTextPeq}>Estado</Text>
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

