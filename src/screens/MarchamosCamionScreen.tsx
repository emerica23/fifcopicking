import {StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput, } from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {SelectList} from 'react-native-dropdown-select-list';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import axios from 'axios';
import {AuthState, authReducer} from '../context/authReducer';
import CustomRowCamiones from '../components/CustomRowCamiones';
import { Button, FAB } from "react-native-paper";
import { globalStyles } from '../presentation/theme/global.styles';
import { TouchableOpacity } from 'react-native';
import { encode } from 'base-64';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {DetalleItem, Estados, IAuxiliar, ITiquete, InfoItem, authInitialState} from '../interfaces/appInterfaces'
import { USUARIO, CLAVE, RUTA } from "@env";

import AsyncStorage from '@react-native-async-storage/async-storage';

interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

export const MarchamosCamionScreen = ({navigation, route}: Props) => {
  const {nomUsuario, encabezado, dataDetalle} = route.params;
  const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [jsonData, setJsonData] = useState<any[]>([]);
  const ambiente = "";
  const [marchamo1,setMarchamo1] = useState('');
  const [marchamo2,setMarchamo2] = useState('');
  const [marchamo3,setMarchamo3] = useState('');
  const [marchamo4,setMarchamo4] = useState('');
  const [marchamo5,setMarchamo5] = useState('');
  const [marchamo6,setMarchamo6] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] =
    useState(false);
  const [modalMarchamosVisible, setModalMarchamosVisible] =
    useState(false);
  const [selectedTicket, setSelectedTicket] = useState('');
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  const [totalCantidad, setTotalCantidad] = useState(0);
  const [miEstado, setMiEstado] = useState<Estados>();
  const [miAuxiliar, setMiAuxiliar] = useState<IAuxiliar>();
  const [selected, setSelected] = useState('');
  const [cantidad, setCantidad] = useState(0);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [poolTiquetes, setPoolTiquetes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  // const [dataDetalle, setDataDetalle] = useState([])
  
  useEffect(() => {
    navigation.setOptions({
      title: 'Marchamos del Camion',
    });
  },[]);



  const procesarLinea = async (im_status:string,im_bahia:string, im_matnr: string,
    im_guia:string, im_werks:string) =>{
    try{
      let data = JSON.stringify({
        ZWM_STATUS_LINEA_GUIA_V2_INPUT: {
          "Import": {
            "IM_STATUS": im_status,
            "IM_BAHIA": im_bahia,
            "IM_GUIA": im_guia,
            "IM_WERKS": im_werks
          }
        },
      });

      const url = RUTA+'/ws_STATUS_LINEA_GUIA_V2'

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
          console.log("RESPUESTA DEL ENDPOINT: ",response.data);
          const resultado = response.data['ZWM_STATUS_LINEA_GUIA_V2_OUTPUT'];
          if (resultado['Export']['EX_ERROR'] === null) {
            // Alert.alert("COMPLETADO","Camion procesado correctamente!")
            console.log("LINEAS","Las lineas se procsaron!")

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
          console.log('MarchamoCamionScreen, Error : ', error);
          setLoading(false);
        });  
      } catch (error) {
        setLoading(false);
        console.log("Error Procesando Camion: " , error);
        dispatch({
          type: 'addError',
          payload: error || 'Información incorrecta',
        });    
      }
    }


    const procesarCamion = async (im_status:string,im_lgnum:string,
      im_camion:string, im_guia:string, im_werks:string,
      marchamo1:string, marchamo2: string, marchamo3: string,
      marchamo4:string, marchamo5: string , marchamo6: string) =>{
      try{
  
        let data = JSON.stringify({
          ZWM_CONFIRMA_GUIA_INPUT: {
            "Import": {
              "IM_WERKS": im_werks,
              "IM_LGNUM":im_lgnum,
              "IM_GUIA": im_guia,
              "IM_CAMION":im_camion,
              "IM_STATUS": im_status,
              "IM_MARCHAMO1":marchamo1,
              "IM_MARCHAMO2":marchamo2,
              "IM_MARCHAMO3":marchamo3,
              "IM_MARCHAMO4":marchamo4,
              "IM_MARCHAMO5":marchamo5,
              "IM_MARCHAMO6":marchamo6    
            }
          },
        });
 
        const url = RUTA+'/ws_ZWM_CONFIRMA_GUIA_V2'
        // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CONFIRMA_GUIA_V2'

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
            const resultado = response.data['ZWM_CONFIRMA_GUIA_V2_OUTPUT'];
            if (resultado['Export']['EX_ERROR'] === null) {
              Alert.alert("Aplicado","Se aplico correctamente");
              navigation.navigate('ChequeoCamionesScreen',{nomUsuario});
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
            if (error.response){
              Alert.alert("Error procesando el Camion",error.response.data.error.message.toString());
            }
            console.log('Error Procesando Camion: ', error);
            // Alert.alert("Error","Procesando el camion")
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

    
  return (
    <ScrollView>
        <KeyboardAwareScrollView>
        <View style={{backgroundColor:'blue', alignItems:'center'}}>
        <Text style={{...globalStyles.cellExGrde, fontSize: 30}}>
          Marchamos
        </Text>
        <View flexDirection='column' style={{marginTop:15}}>
          <View flexDirection='row' >
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 1</Text>
              <TextInput
                autoCorrect={false}
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                enterKeyHint='enter'
                onChangeText={(val) => setMarchamo1(val)}
                blurOnSubmit={false}
                autoCapitalize="none"
                value={marchamo1}
              />
            </View>
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 2</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={setMarchamo2}
                blurOnSubmit={false}
                autoCapitalize="none"
                value={marchamo2}
              />
            </View>
          </View>
          <View flexDirection='row' >
            <View >
            <Text style={{fontSize:20, color:'white'}}>Marchamo 3</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo3(texto)}
                value={marchamo3}
              />
            </View>
            <View >
            <Text style={{fontSize:20, color:'white'}}>Marchamo 4</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo4(texto)}
                value={marchamo4}
              />
            </View>
          </View>
          <View flexDirection='row' >
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 5</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo5(texto)}
                value={marchamo5}
              >
              </TextInput>
            </View>
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 6</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo6(texto)}
                value={marchamo6}
              >
              </TextInput>
            </View>
          </View>
        </View>

        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            marginLeft: 5,
            marginTop:110,
            alignSelf: 'center',
          }}>
          <FAB
            // style={globalStyles.fabI}
            onPress={() => {
              procesarLinea('0001', dataDetalle[0]['bahia'], dataDetalle[0]['codigoMaterial'], dataDetalle[0]['guia'],dataDetalle[0]['werks'])
              // estado 3 es aprobado
              procesarCamion('3',encabezado.lgnum,encabezado.cam,encabezado.guia,encabezado.werks,
                marchamo1,marchamo2,marchamo3, marchamo4, marchamo5, marchamo6);
              }}
          label='Procesar'
          />
        </View>
        </View>
      </KeyboardAwareScrollView>
    </ScrollView>
  );
};
