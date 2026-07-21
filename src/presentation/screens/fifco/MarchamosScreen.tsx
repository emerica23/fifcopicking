import {StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput, } from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {SelectList} from 'react-native-dropdown-select-list';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import axios from 'axios';
import CustomRowCamiones from '../components/CustomRowCamiones';
import { Button, FAB } from "react-native-paper";
import { TouchableOpacity } from 'react-native';
import { encode } from 'base-64';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {DetalleItem, Estados, IAuxiliar, ITiquete, InfoItem, authInitialState} from '../interfaces/appInterfaces'
import { USUARIO, CLAVE, RUTA } from "@env";
import { globalStyles } from '../../theme/global.styles';
import { confirmarGuia } from '../../../actions/products/confirmarGuia';
import { statusLineaTarima } from '../../../actions/products/statusLineaTarima';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';


interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

export const MarchamosScreen = ({navigation, route}: Props) => {
  const {encabezado, dataDetalle} = route.params;
  // const [state, dispatch] = useReducer(authReducer, authInitialState);  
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

  let nomUsuario = '';

  useEffect(() => {
    navigation.setOptions( { title:'Marchamos' });      

    const setUsuario = async () =>{
      nomUsuario = await StorageAdapter.getItem('userId');
    }
    setUsuario();

  },[]);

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
            
          <TouchableOpacity
            style={{...globalStyles.fabC, width:300}} 
            onPress={ async ()=> {
              if (marchamo1 !== ''){
                try{
                  //Procesar el encabezado de la guia
                  const resultado = await confirmarGuia(
                    nomUsuario,
                    encabezado.werks,
                    encabezado.lgnum,
                    encabezado.guia,
                    encabezado.cam,
                    '3',
                    marchamo1,
                    marchamo2,
                    marchamo3,
                    marchamo4,
                    marchamo5,
                    marchamo6,
                  );
                  console.log('Resultado de confirmarGuia:', resultado);
                  if (resultado === true) {
                    Alert.alert("Éxito", "Cierre de Camión aplicado correctamente");
                    await statusLineaTarima(dataDetalle);
                    navigation.navigate('ChequeoCamiones');
                  } else if (resultado === false) {
                    Alert.alert("Error", "Error al procesar cierre del camión");
                  }
                } catch (error) {
                  console.error("Error en la confirmación de guía:", error);
                  Alert.alert("Error", "Hubo un problema al procesar la guía");
                }
                setModalMarchamosVisible(false);
                setModalVisible(false);
              }
            }
            }
            >
              <Text style={globalStyles.buttonText}>Procesar</Text>
          </TouchableOpacity>

        </View>
        </View>
      </KeyboardAwareScrollView>
    </ScrollView>
  );
};
