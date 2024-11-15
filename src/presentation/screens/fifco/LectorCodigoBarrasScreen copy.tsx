import Barcode from 'react-native-barcode-builder';
import axios from 'axios';

import {StackScreenProps} from '@react-navigation/stack';
import {NavigationActions} from 'react-navigation';
import React, {useEffect, useRef, useState, useContext, useReducer, useCallback} from 'react';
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
import {MolidadStackParams} from '../navigator/ModalidadNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {loginStyles} from '../theme/loginTheme';
import { encode } from 'base-64';
import { DetalleItem, Estados, ITiquete, InfoItem } from '../interfaces/appInterfaces';
import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import { TextInputAffix } from 'react-native-paper/lib/typescript/components/TextInput/Adornment/TextInputAffix';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { styles } from '../../../theme/appTheme';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';
import { useTarimaStore } from '../../store/auth/tarimasStore';
import { useShallow } from 'zustand/react/shallow';
import { useTiqueteStore } from '../../../store/tiquete-store';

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
 
  // let nomUsuario = '00000769';
  // const barcodeValue = "840606526"; // Valor del código de barras
  
  const loadCamiones = useTarimaStore(useShallow( state => state.loadCamiones));
  const{camiones} = useTarimaStore(useShallow(state => state.camiones));
  const getTotalUnidades = useTarimaStore(state => state.getTotalUnidades);
  const { getDetallesPorGuia } = useTarimaStore();
  const isFocused = useIsFocused();
  // const {user, logOut} = useContext(AuthContext);

  const [textValue, setTextValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [poolTiquetes, setPoolTiquetes] = useState(null);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [nomUsuario, setNomUsuario] = useState<string>('');

  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete)

  const ubicacionRef = useRef();

  const ClearData = () => {
    setTextValue('');
    return true;
  };

  useEffect(() => {
    navigation.setOptions({ headerShown: false }); 
    const cargarDatosUsuario = async () => {
      const usuario = await StorageAdapter.getItem('userId');
      setNomUsuario(usuario || '');
      await loadCamiones(usuario);
      setLoading(false);
    };
    cargarDatosUsuario();    
  }, []);

  useEffect(() => {    
    ClearData();
    
  }, [isFocused]);

  useFocusEffect(  
    useCallback(() => {
      // Lógica para cargar los datos
      const cargarDatos = async () =>{
        setLoading(true);
        // nomUsuario = await StorageAdapter.getItem('userId');
        await loadCamiones(nomUsuario);
        setLoading(false);
      }    
      cargarDatos();
    }
    , [loadCamiones]) // El array vacío asegura que se ejecute cada vez que se vuelve a la pantalla
  );


  const onSearch = async () => {
    Keyboard.dismiss();

    if (textValue){
      // setSelectedTicket(item.guia);
      showProductos(textValue);
    } else {
      Alert.alert("Error", "Debe ingresar un numero de tiquete!")
    }
    
  };  

  const filterCamionByGuia = async (guia: string) => {
    const dataCamionFiltrado = camiones?.filter(item => item.guia === guia);
    return dataCamionFiltrado;
  };

  const filterDataByGuia = (guia: string) => {   
    const dataDetalle = getDetallesPorGuia(guia);
    return dataDetalle.filter(item => item.guia === guia);
  };

  const showProductos = (guia:string) => {    
    if (guia){      
      const item = filterCamionByGuia(guia);
      const dataDetalle = filterDataByGuia(guia);
      console.log('ITEM DESDE LECTOR', item);
      if (item && dataDetalle){
        navigation.navigate('DetalleTiqueteCamionScreen',{nomUsuario, item, dataDetalle}); 
      }else{
        Alert.alert(`Tiquete ${guia}`,"No se encontro información asocida al tiquete");
      }
    }
    else {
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
