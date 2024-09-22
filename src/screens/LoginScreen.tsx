import React, {useContext, useEffect, useRef, useState} from 'react';
import VersionNumber from 'react-native-version-number';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {BackGround} from '../components/BackGround';
import {WhiteLogo} from '../components/WhiteLogo';
import {Avatar} from '../components/Avatar';
import {AuthContext} from '../context/AuthContext';
import {useForm} from '../hooks/useForm';
import {loginStyles} from '../theme/loginTheme';
import {StackScreenProps } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {styles} from '../theme/appTheme';
import { encode } from 'base-64';

interface Props extends StackScreenProps<any, any> {}
import {useIsFocused, useScrollToTop} from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ModalCambiarClave from '../components/ModalCambiarClave';
import { BottomTabNavigator } from '../presentation/navigators/BottomTabNavigator';
import { useTiqueteStore } from '../store/tiquete-store';
import { set } from 'react-hook-form';
import { USUARIO, CLAVE, RUTA } from "@env";

export const LoginScreen = ({navigation}: Props) => {
  // Keyboard.dismiss();
  // const navigation = useNavigation();

  let isFocused = useIsFocused();

  const {signIn, estado, errorMessage, removeError, logOut, status} =
    useContext(AuthContext);

  const [Refresh, setRefresh] = useState(false);
  const urlRef = useRef(null);
  const puertoRef = useRef(null);
  const usuarioSapRef = useRef(null);
  const claveSapRef = useRef(null);
  const passwordRef = useRef(null);
  const [Rol, setRol] = useState('normal');
  const [selectAdministrador, setSelectAdministrador] = useState('normal');
  const [urlProduccion, setUrlProduccion] = useState(RUTA);
  const [baseIP, setBaseIP] = useState('');
  const [basePort, setBasePort] = useState('');
  const [usuarioSap, setUsuarioSap] = useState('');
  const [claveSap, setClaveSap] = useState('');
  const [nomUsuario, setNomUsuario] = useState('');

  const [modalVisible, setModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Estado para controlar la visualización del indicador de carga
  const [loading, setLoading] = useState(false);
  
  const {usuario, clave, onChange} = useForm({
    usuario: '',
    clave: '',
  });

  const LimpiarUser = () => {
    onChange('', 'usuario');
    setNomUsuario('');
    usuarioSapRef.current.focus();
  };

  const saveData = async (storage_key, value) => {
    try {
      await AsyncStorage.setItem(storage_key, value);
    } catch (e) {
      Alert.alert('Error al tratar de guardar el dato');
    }
  };

  const getBaseURL = async () => {
    try {
      const urlProduccion2 = await AsyncStorage.getItem('urlProduccion');
      if (urlProduccion2 !== null){
        setUrlProduccion(urlProduccion2);
      }else{
        setUrlProduccion(RUTA);
      }
    } catch (e) {
      Alert.alert('Fallo al leer  el dato');
    }
  };

  const LimpiarClave = () => {
    onChange('', 'clave');
  };

  useEffect(() => {
    getBaseURL();
    setUrlProduccion(urlProduccion);
  }, []);

  useEffect(() => {
    const willFocusSubscription = navigation.addListener('focus', () => {
      LimpiarUser();
      LimpiarClave();
      getBaseURL();
      //onLogout();
    });
    return willFocusSubscription;
  }, [isFocused]);

  useEffect(() => {
    setLoading(true);
    console.log("ESTADO CAMBIO",estado);
    if (estado === "autorizado"){
      console.log("Parametro que se va a pasar al navigation", nomUsuario);
      navigation.navigate('ModalidadScreen',{nomUsuario});
    }else{
      if (usuario != '' || usuario != undefined && estado != null){
        Alert.alert("Fallo de autenticación", "Las credenciales ingresadas no son válidas!")
      }
    }
    setLoading(false);    
  }, [estado]);

  useEffect(() => {
    setBasePort('');
    setBaseIP('');
    usuarioSapRef.current.focus();
    
  }, [errorMessage]);

  useEffect(() => {
    if (!modalVisible) {
      usuarioSapRef.current.focus();
    }
  }, [modalVisible]);

  const onLogin = async () => {
    setIsLoading(true);
    try{
      if (nomUsuario != '' && clave != '') {
        Keyboard.dismiss();
        await signIn({
          username: nomUsuario,
          password: clave,
          esAdministrador: Rol,
        });
        
      } else {      
        Alert.alert('Datos inválidos!', 'Debe ingresar un usuario y clave');
        usuarioSapRef.current.focus();
      }  
    }catch(error){
      console.log("Error al iniciar session", error);
    }finally{
      setIsLoading(false);
    }
  };

  const onLogout = () => {
    // logOut();
    navigation.setOptions({title: 'Regresar'});
    navigation.navigate('ModalidadLoginScreen',{nomUsuario});
    setIsLoading(false);

  };

  const ProbarConexion = async () => {
    setLoading(true);
    
    if (urlProduccion.trim() === '' && usuarioSap.trim() === ''  && claveSap.trim() ==='') {
      if (urlProduccion.trim() === '') {
        Alert.alert('Error !', 'Debe indicar una URL válida');
        urlRef.current.focus();
      }
      if (usuarioSap.trim() === '') {
        Alert.alert('Error !', 'Debe ingresar un usuario válido!');        
        usuarioSapRef.current.focus();
      }
      if (claveSap.trim() === '') {
        Alert.alert('Error !', 'Debe ingresar una clave válida!');        
        claveSapRef.current.focus();
      }
    } else {
      console.log('Testing Coneccion.....');
      // const result = await fetch('http://' + baseIP + ':' + basePort + '/')

      let data = JSON.stringify({
        ZWM_VALIDA_USUARIO_V2_INPUT: {
          "Import": {
            "PI_CLAVE":"0000",
            "PI_USUARIO":"00000000"
            }
        }
      });

      const config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `${RUTA}/ws_ZWM_VALIDA_USUARIO_V2`,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
        },
        data: data,
      };
      
      console.log("DATA", data);
      console.log("URL", config.url);

      axios.request(config)
      .then(response => {
        const resultado = response.data['ZWM_VALIDA_USUARIO_V2_OUTPUT'];
        if (resultado['Export']['EX_ERROR'] === 'X') {
          Alert.alert("CONEXION EXITOSA","Se logro conectar al API");
          saveData('usuarioSap', usuarioSap);
          saveData('claveSap', claveSap);
          saveData('urlProduccion', urlProduccion);  
        } else {
          setUsuarioSap('');
          setClaveSap('');
          saveData('usuarioSap', '');
          saveData('claveSap', '');  
          Alert.alert("ERROR","La configuracion de conexion al API no es valida!");
          dispatch({
            type: 'addError',
            payload: 'Información incorrecta',
          });
        }
      })
      .catch(error => {
        console.log("Usuario: ",usuarioSap);
        console.log("Clave:",claveSap);
        console.log("URL Produccion",urlProduccion);
        console.log('Error Configurando conexión: ', error);
        Alert.alert('Error Configurando conexión: ', "Los datos son inválidos");
        setLoading(false);
      });  

      // const result = await fetch(`${urlProduccion}/ws_ZWM_VALIDA_USUARIO_V2`)
      //   .then(response => response.status)
      //   .catch(error => {
      //     console.error(error);
      //   });
      // if (result == 200) {
      //   saveData('baseIP', baseIP);
      //   saveData('basePort', basePort);
      //   saveData('baseURL', 'http://' + baseIP + ':' + basePort + '/api');

      //   Alert.alert('Conexión exitosa!');
      // } else {
      //   setBaseIP('');
      //   setBasePort('');
      //   saveData('baseIP', '');
      //   saveData('basePort', '');
      //   Alert.alert('Error', 'Fallo la conexión');
      // }
    }
    setLoading(false);
  };

  const onChangeSelect = (selectAdministrador: string, field: string) => {
    if (selectAdministrador === 'normal') {
      setRol('normal');
      setSelectAdministrador({
        selectAdministrador,
        [field]: selectAdministrador,
      });
    }
    if (selectAdministrador === 'administrador') {
      setRol('administrador');
      setSelectAdministrador({
        selectAdministrador,
        [field]: selectAdministrador,
      });
    }
  };

  if (nomUsuario == '4dm1n-f1fc0' && clave == '53gur1d4d-f1fc0') {
    return (
      <View style={loginStyles.formContainer}>
        <Text        
          style={{...loginStyles.label, marginBottom:20}}>
          Configurar el WS
        </Text>

        <Text style={loginStyles.buttonTextPequeno}>URL del WS</Text>
        <TextInput
          autoFocus={true}
          style={[
            loginStyles.inputUrl,
            Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
          ]}
          placeholderTextColor="grey"
          placeholder="https://"
          underlineColorAndroid="red"
          autoCorrect={false}
          ref={urlRef}
          onChangeText={setUrlProduccion}
          value={urlProduccion}
          onSubmitEditing={() => {
            usuarioSapRef.current.focus();
          }}
        />
        <Text style={loginStyles.buttonTextPequeno}>Usuario SAP:</Text>
        <TextInput
          placeholder="Usuario SAP"
          maxLength={25}
          placeholderTextColor="grey"
          keyboardType="name-phone-pad"
          underlineColorAndroid="red"
          style={[
            loginStyles.inputField,
            Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
          ]}
          selectionColor="white"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={(valor) => setUsuarioSap(valor)}
          value={usuarioSap}
          ref={usuarioSapRef}
        />
        <Text style={loginStyles.buttonTextPequeno}>Constraseña:</Text>
        <TextInput
          placeholder="Contraseña"
          maxLength={25}
          placeholderTextColor="grey"
          keyboardType="name-phone-pad"
          underlineColorAndroid="red"
          style={[
            loginStyles.inputField,
            Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
          ]}
          selectionColor="white"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={(valor)=> setClaveSap(valor)}
          value={claveSap}
          ref={claveSapRef}
        />
        <ActivityIndicator
          animating={loading}
          color="red"
          size="large"
          style={stylesLocal.ActivityIndicatorBG}
        />

        <View style={{width: 150, height: 50, marginTop: 20}}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => ProbarConexion()}
            style={loginStyles.buttonAprobar}>
            <Text style={loginStyles.buttonTextAprobar}>Probar Conexión </Text>
          </TouchableOpacity>
        </View>

        {/* <View> */}
        <View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={loginStyles.button}
            onPress={() => {
              // onChange('', 'usuario');
              if (urlProduccion === '' && usuarioSap === '' && claveSap ==='') {
                Alert.alert(
                  'Advertencia!',
                  'No ha definido una dirección válida para conectarse al API',
                );
              } else {
                setNomUsuario('');
                onChange('', 'clave');
                //onLogout();
              }
            }}>
            <Text style={loginStyles.buttonTextPequeno}>Aceptar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  } else {
    return (
      <>
        {/* Background*/}
        <BackGround />

        <KeyboardAvoidingView
          style={{
            flex: 1,
            alignItems: 'center',
          }}>
          {/* behavior={Platform.OS === 'ios' ? 'padding' : 'height'}> */}
          <View style={loginStyles.formContainer}>
            {/* Keyword */}
            {loading && <ActivityIndicator size="large" color="white" />}

            <Avatar/>
            <View>
              {!false && (
                <View style={loginStyles.globalMargin}>
                  <Text style={loginStyles.label}>Usuario:</Text>
                  <TextInput
                    autoFocus={true}
                    keyboardType="name-phone-pad"
                    ref={usuarioSapRef}
                    style={[
                      loginStyles.inputField,
                      Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                    ]}
                    selectionColor="silver"
                    onChangeText={setNomUsuario}
                    value={nomUsuario}
                    // onSubmitEditing={() => {
                    //   passwordRef.current.focus();
                    // }}
                    blurOnSubmit={false}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <Text style={loginStyles.label}>Contraseña:</Text>
                  <TextInput
                    secureTextEntry={true}
                    style={[
                      loginStyles.inputField,
                      Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                    ]}
                    ref={passwordRef}
                    selectionColor="silver"
                    onChangeText={value => onChange(value, 'clave')}
                    value={clave}
                    // onSubmitEditing={() => {
                    //   onLogin();
                    // }}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
              )}

                <View style={loginStyles.buttonContainer}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={loginStyles.button}
                    onPress={onLogin}>
                    <Text style={loginStyles.buttonText}>Ingresar</Text>
                    <Icon name="key" size={20} />
                  </TouchableOpacity>
                </View>
                {isLoading && <ActivityIndicator size="large" color="white" />}
              <View style={{marginTop: 10, alignItems: 'center'}}>
                <Text style={loginStyles.labelVersion}>AppVersion:{VersionNumber.appVersion}</Text>
              </View>
            </View>
          </View>          
          {/* <WhiteLogo /> */}
        </KeyboardAvoidingView>
      </>
    );
  }
};

const stylesLocal = StyleSheet.create({
  productId: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'black',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 20,
    borderColor: 'rgba(0,0,0,0.5)',
    height: 25,
    marginTop: 2,
    marginLeft: 5,
    marginRight: 10,
  },
  productName: {fontSize: 12, paddingHorizontal: 5, marginLeft: 5},
  itemSeparator: {
    borderBottomWidth: 2,
    marginVertical: 3,
    borderBottomColor: 'rgba(217,14,3,0.8)',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ActivityIndicatorBG: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 10,
  },
  flex: {
    flex: 1,
  },
  headerTitle: {
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  subHeaderContainer: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 5,
    marginVertical: 5,
    marginHorizontal: 10,
  },
  subHeaderTitle: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    backgroundColor: '#2c1855',
    padding: 10,
    borderRadius: 10,
  },
  defaultText: {
    color: 'black',
  },
  welcome: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
  },
  instructions: {
    textAlign: 'center',
    color: '#333333',
    marginBottom: 5,
  },
});
