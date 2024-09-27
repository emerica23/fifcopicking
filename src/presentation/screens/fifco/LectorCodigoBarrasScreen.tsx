// import Svg from 'react-native-svg';
import Barcode from 'react-native-barcode-builder';
import axios from 'axios';
// import {AuthState, authReducer} from '../context/authReducer';

import {StackScreenProps} from '@react-navigation/stack';
import {NavigationActions} from 'react-navigation';
import React, {useEffect, useRef, useState, useContext, useReducer} from 'react';
//import TcpSocket from 'react-native-tcp-socket';
import {
  FlatList,
  Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  View,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import {Divider} from 'react-native-paper';
// import {ProductsStackParams} from '../navigator/ProductsNavigator';
import {MolidadStackParams} from '../navigator/ModalidadNavigator';
// import {styles} from '../theme/appTheme';
import Icon from 'react-native-vector-icons/Ionicons';
// import {AuthContext} from '../context/AuthContext';
import {loginStyles} from '../theme/loginTheme';
import { encode } from 'base-64';

//import fifcoApi from '../api/fifcoApi';
import {useIsFocused} from '@react-navigation/native';
import { TextInputAffix } from 'react-native-paper/lib/typescript/components/TextInput/Adornment/TextInputAffix';
// import { WhiteLogo } from '../components/WhiteLogo';

import { ITiquete, InfoItem, authInitialState } from '../interfaces/appInterfaces';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { styles } from '../../../theme/appTheme';

interface Props
  extends StackScreenProps<MolidadStackParams, 'ChequeoTiquetesScreen'> {}

// const BarcodeGenerator = () => {
  
//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Svg width={200} height={100}>
//         <Barcode value={barcodeValue} format="CODE128" />
//       </Svg>
//     </View>
//   );
// };


export const LectorCodigoBarrasScreen = ({navigation,route}: Props) => {
  // const {nomUsuario} = route.params;
  const nomUsuario = '00000769';
  // const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const barcodeValue = "123456789"; // Valor del código de barras
  const isFocused = useIsFocused();
  // const {user, logOut} = useContext(AuthContext);
  const [textValue, setTextValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [poolTiquetes, setPoolTiquetes] = useState(null);
  const [dataDetalle, setDataDetalle] = useState([])

  const ubicacionRef = useRef();

  const ClearData = () => {
    setTextValue('');
    return true;
  };

  useEffect(() => {
    navigation.setOptions({ headerShown: false });      
  }, []);

  useEffect(() => {    
    ClearData();
  }, [isFocused]);

  const ConfirmarLogout = () => {
    return Alert.alert('Salir', 'Desea salir de la App de Fifco', [
      {
        text: 'No',
        size: 18,
        onPress: () => {
          ubicacionRef.current.focus();
        },
      },
      // The "Si" button
      {
        text: 'Si',
        size: 18,
        onPress: async () => {
          logOut();
          navigation.setOptions({title: 'Fifco'});
          navigation.navigate('LoginScreen');
        },
      },
    ]);
  };

  function obtenerEstructura(datos: ITiquete[]){
    // Creamos un objeto para almacenar los datos maestros y detalles
    
    let detalle = [];
    let maestro = [];
    let indice = 1;
    let indiceDetalle = 1;
    let guia = '';

    datos.forEach((item: InfoItem) => {
      if (guia!=item.GUIA) {
        console.log("DATOS DEL ITEM OJO..... ",item);
        maestro.push(
        {
          id: indice,
          color: 'yellow',
          estado: 'Pendiente',
          werks: item.WERKS,      
          lgnum: item.LGNUM,
          guia: item.GUIA,
          cam: item.CAMION,
          zona: item.ZONA,
          status: item.STATUS_GUIA,
          preparador: item.PERNR,
          marchamo1: "",
          marchamo2: "",
          marchamo3: "",
          marchamo4: "",
          marchamo5: "",
          marchamo6: "",
          tpTarima: item.TIPO_TARIMA,
          mj: item.RUTA,
          responsable: item.SNAME,
          viajes: item.VIAJE,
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
        estado:'Pendiente',
        status: (item.STATUS_LINEA != null ? item.STATUS_LINEA !=  null : "Pendiente"),
        bahia: item.BAHIA,
        werks: item.WERKS,
        preparador: item.PERNR
      })
      indiceDetalle +=1;

    });
    return {"maestro":maestro,"detalle":detalle};

  }  


  const onSearch = async () => {
    Keyboard.dismiss();
    
    try {
  
      let data = JSON.stringify({
        ZWM_SOLICITA_TARIMAS_V2_INPUT: {
          Import: {
            IM_PERSNR: nomUsuario,
          },
        },
      });

     
        // const usuario= await AsyncStorage.getItem('usuarioSap');   
        // const clave = await AsyncStorage.getItem('claveSap'); 
        const usuario= USUARIO
        const clave = CLAVE
      
      const url = RUTA+'/ws_ZWM_SOLICITA_TARIMAS_V2'
      // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_SOLICITA_TARIMAS_V2'

      let config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: url,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${encode(`${usuario}:${clave}`)}`,
        },
        data: data,
      };

      setLoading(true);

      axios.request(config)
        .then(response => {
          console.log("Encontro datos")
          const resultado = response.data['ZWM_SOLICITA_TARIMAS_V2_OUTPUT'];
          if (resultado["Export"]["EX_ERROR"] ==="X"){
            Alert.alert(resultado["Export"]["EX_ERROR_TXT"])
            setLoading(false);
          }else{
            if (resultado['Table_Output']['TA_INFO'] != null) {
              console.log("RESULTADO", resultado);
              const datos = resultado['Table_Output']['TA_INFO'];
              const estructura: {
                ID: number;
                ESTATUS: string;
                CAMION: string;
                Zona: string;
                tipoTarima: string;
                Mj: string;
                Guia: string;
                Responsable: string;
                Viajes: string;
                Estado: string;
                preparador: string;
              }[] = obtenerEstructura(datos);
              console.log("DATOS PARA CREAR ESTRUCTURA", datos);
              setPoolTiquetes(estructura["maestro"]);
              setDataDetalle(estructura["detalle"]);
              showProductos(estructura, textValue);
            } else {
              console.log("ERROR CARGANDO LOS DATOS .......");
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
          }
        })
        .catch(error => {
          Alert.alert("No hay datos para mostrar");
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
  };  

  const filterDataByGuia = (datos: any, guia: string) => {   
    const encabezadoTiquetes = datos["maestro"];
    const detalleTiquetes = datos["detalle"];
    const encebezadoGuia = encabezadoTiquetes.filter(item => item.guia == guia); 
    const detalleGuia = detalleTiquetes.filter(item => item.guia === guia);
    console.log("DETALLE FILTRADO ",detalleGuia)
    if (encebezadoGuia){
      return {"encabezadoGuia": encebezadoGuia, "detalleGuia":detalleGuia};
    } else{
      return {"encabezadoGuia": null, "detalleGuia":null};
    }

  };

  const showProductos = (estructura: any, guia:string) => {
    console.log("GUIA RECIBIDA ", guia);
    if (guia){
      const resultado = filterDataByGuia(estructura,guia);
      console.log("RESULTADO FILTRO", resultado);
      const encabezado = resultado["encabezadoGuia"] 
      console.log("RESULTADO ENCABEZADO", encabezado);
      // TODO: PENDIENTE VALIDAR CUANDO NO ENCUENTRE LA GUIA INGRESADA
      if (encabezado.length>0){
        const item = resultado["encabezadoGuia"];
        const dataDetalle = resultado["detalleGuia"];
        navigation.navigate('DetalleTiqueteCamionScreen',{nomUsuario, item, dataDetalle})  
      }else{
        Alert.alert("NO ENCONTRADO", "El número de tiquete ingresado no es válido!");
      }

    } else {
      Alert.alert("Error", "Debe escanear un tiquete")
    }
  };


  return(
    <KeyboardAvoidingView>
    
    <ScrollView>
    <View style={styles.globalMargin}>
      {/* <WhiteLogo/> */}
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      </View>
        {/* <Text style={myStyle.label}>Lector de código de barras</Text> */}
        <View style={myStyle.codigoBarrasInput}>
          <View>
            {/* <Svg width={200} height={100}>
              <Barcode value={barcodeValue} format="CODE128" />
            </Svg> */}
          </View>
        </View>
        <View>
          <Text style={myStyle.label}>Código de barras:</Text>
          <View style={myStyle.textInput}>
            <TextInput
              keyboardType='numeric'
              style={{fontSize:20, textAlign:'center'}}
              maxLength={15}
              autoFocus={true}
              autoCapitalize="none"
              autoCorrect={false}
              value={textValue}
              onChangeText={setTextValue}
              onSubmitEditing={() => onSearch()}
            />
          </View>
        </View>
      </View>
      {/* <View style={{alignItems:'center', flexDirection:'row', margin:5,alignSelf:'center'}}>
          <TouchableOpacity
            onPress={() => {
              onSearch();
            }}>
            <Text style={{...myStyle.botonCerrar, marginTop:10, marginBottom:10, marginLeft: 20, color:'white', alignItems:'center', alignSelf:'center'}}>
              Aceptar
            </Text>
          </TouchableOpacity>
      </View> */}
      </ScrollView>
    </KeyboardAvoidingView>    
  )
};

const myStyle = StyleSheet.create({
  container: {
    // backgroundColor: 'red'
  },
  textBackground: {
    backgroundColor: '#F3F1F3',
    borderRadius: 50,
    height: 40,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginTop: 10,
    elevation: 5,
    marginHorizontal: 20,
  },
  textInput: {
    marginTop:10,
    fontSize: 18,    
    borderRadius:30,
    borderWidth:2,
    margin:12,
    
  },
  codigoBarrasInput: {
    fontSize: 18,    
    height:200,
    alignItems:'center',    
    borderRadius:30,
    borderWidth:2,
    marginTop:10,
    marginBottom:30

  },
  activityContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: 'blue',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
    textAlign:'center'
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
    }
});
