import React, {
  FC,
  ReactElement,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  View,
  Alert,
  TextInput,
  Button,
  Keyboard,
  ScrollView,
} from 'react-native';
// import {Icon} from 'react-native-elements';
import Icon from 'react-native-vector-icons/Ionicons';
import {AuthContext} from '../context/AuthContext';
import {useForm} from '../hooks/useForm';
import {loginStyles} from '../theme/loginTheme';
// import despachosApi from '../api/despachosApi';
import {
  DespachosResponse,
  LoginResponse,
  TrasladosResponse,
  Usuario,
} from '../interfaces/appInterfaces';
import qs from 'qs';
import {PrivateValueStore} from '@react-navigation/native';
// import fifcoApi from '../api/fifcoApi copy';
import fifcoApi from '../api/fifcoApi';

export default function ModalCambiarClave({modalVisible, setModalVisible}) {
  const usuarioRef = useRef(null);
  const claveOriginalRef = useRef(null);
  const claveNuevaRef = useRef(null);
  const claveConfirmadaRef = useRef(null);
  const [Rol, setRol] = useState('normal');
  const [autenticado, setAutenticado] = useState(false);
  const [claveNuevaValida, setClaveNuevaValida] = useState(false);
  const [refrescar, setRefrescar] = useState(false);
  const {usuario, claveOriginal, nuevaClave, confirmarClave, onChange} =
    useForm({
      usuario: '',
      claveOriginal: '',
      nuevaClave: '',
      confirmaraClave: '',
    });

  const modalContainerStyle = {
    flex: 1,
    justifyContent: 'center',
  };

  const modalStyle = {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 16,
    paddingHorizontal: 30,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: {
      with: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  };

  const titleStyle = {
    alignText: 'center',
    color: 'blue',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  };

  const labelStyle = {
    fontSize: 15,
    fontWeight: 'bold',
  };

  const ValidaUsuario = async () => {
    // const ValidaUsuario = async (username, clave) => {
    Keyboard.dismiss();
    try {
      if (usuario !== '' && claveOriginal !== '') {
        Keyboard.dismiss();
        const resp = await fifcoApi.post<DespachosResponse>(
          `auth/usuario/${usuario}`,
          claveOriginal,
        );
        if (resp.data.resultado.result == 'X') {
          if (nuevaClave != '' && confirmarClave != '') {
            if (nuevaClave == confirmarClave) {
              CambiarClave();
              setModalVisible(!setModalVisible);
            } else {
              Alert.alert(
                'Error',
                'La contraseña nueva y la confirmación deben ser iguales',
              );
            }
          } else {
            claveNuevaRef.current.focus();
            Alert.alert(
              'Error',
              'Debe ingresar una nueva clave y volver a escribirla para confirmarla',
            );
          }
        } else {
          Alert.alert('Error', 'El usuario o la contraseña no son válidos');
        }
      } else {
        Alert.alert('Error!', 'Debe ingresar su usuario y clave');
        usuarioRef.current.focus();
      }
    } catch (Err) {
      Alert.alert('Error', Err.toString());
    }
  };

  // useEffect(() => {
  //   ValidaUsuario();
  // }, [refrescar]);

  const CambiarClave = async () => {
    try {
      const resp = await fifcoApi.post<TrasladosResponse>(
        `/usuario/cambiarclave/${usuario}`,
        nuevaClave,
      );

      let respuesta = [];
      respuesta = resp.data.resultado.split('<line>');
      Alert.alert(respuesta[1].toString());
    } catch (Err) {
      Alert.alert('Error', Err.toString());
    }
  };

  const ConfirmarCambioClave = () => {
    if (nuevaClave === confirmarClave) {
      setClaveNuevaValida(true);
      return true;
    } else {
      return false;
    }
  };

  // useEffect(() => {
  //   ConfirmarCambioClave();
  // }, [nuevaClave, confirmarClave]);

  const AplicarCambio = () => {
    if (nuevaClave === confirmarClave && autenticado === true) {
      // CambiarClave();
      setModalVisible(!setModalVisible);
    } else {
      Alert.alert(
        'No se puede cambia su contraseña',
        '¿Desea salir de la pantalla si hacer el cambio?',
        [
          {
            text: 'No',
            size: 18,
            onPress: () => {
              onChange('', nuevaClave);
              onChange('', confirmarClave);
              claveNuevaRef.current.focus();
            },
          },
          {
            text: 'Si',
            size: 18,
            onPress: () => {
              setModalVisible(!setModalVisible);
            },
          },
        ],
      );
    }
  };

  return (
    <>
      <Modal visible={modalVisible} transparent={true} animationType={'slide'}>
        <ScrollView>
          <View style={modalContainerStyle}>
            <View style={modalStyle}>
              <View>
                <Text style={titleStyle}>Cambiar su contraseña</Text>
              </View>
              <View style={{marginBottom: 10}}>
                <Text style={labelStyle}>Nombre de usuario:</Text>
                <TextInput
                  autoFocus={true}
                  placeholderTextColor="grey"
                  style={[
                    loginStyles.inputField,
                    Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                  ]}
                  ref={usuarioRef}
                  selectionColor="silver"
                  onChangeText={value => onChange(value, 'usuario')}
                  value={usuario}
                  onSubmitEditing={() => {
                    claveOriginalRef.current.focus();
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              <View style={{marginBottom: 10}}>
                <Text style={labelStyle}>Clave actual:</Text>
                <TextInput
                  placeholder="********"
                  placeholderTextColor="grey"
                  secureTextEntry={true}
                  style={[
                    loginStyles.inputField,
                    Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                  ]}
                  ref={claveOriginalRef}
                  selectionColor="silver"
                  onChangeText={value => onChange(value, 'claveOriginal')}
                  value={claveOriginal}
                  onSubmitEditing={() => {
                    claveNuevaRef.current.focus();
                  }}
                  // onSubmitEditing={() => {
                  //   onLogin();
                  // }}
                  // onSubmitEditing={onLogin}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              <View style={{marginBottom: 10}}>
                <Text style={labelStyle}>Nueva clave:</Text>

                <TextInput
                  placeholder="********"
                  placeholderTextColor="grey"
                  secureTextEntry={true}
                  style={[
                    loginStyles.inputField,
                    Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                  ]}
                  ref={claveNuevaRef}
                  selectionColor="silver"
                  onChangeText={value => onChange(value, 'nuevaClave')}
                  value={nuevaClave}
                  onSubmitEditing={() => {
                    ConfirmarCambioClave();
                    claveConfirmadaRef.current.focus();
                  }}
                  // onSubmitEditing={onLogin}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              <View style={{marginBottom: 10}}>
                <Text style={labelStyle}>Confirmar clave:</Text>

                <TextInput
                  placeholder="********"
                  placeholderTextColor="grey"
                  secureTextEntry={true}
                  style={[
                    loginStyles.inputField,
                    Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
                  ]}
                  ref={claveConfirmadaRef}
                  selectionColor="silver"
                  onChangeText={value => onChange(value, 'confirmarClave')}
                  value={confirmarClave}
                  onSubmitEditing={() => {
                    ConfirmarCambioClave();
                  }}
                  // onSubmitEditing={onLogin}
                  autoCapitalize="none"
                  autoCorrect={false}
                  // onSubmitEditing={() => {
                  //   usuarioRef.current.focus();
                  // }}
                  onBlur={() => {
                    if (ConfirmarCambioClave() === false) {
                      claveNuevaRef.current.focus();
                      onChange('', nuevaClave);
                      Alert.alert('Las claves no coinciden');
                    }
                  }}
                />
              </View>
              <View style={{marginBottom: 10}}>
                <TouchableOpacity
                  style={loginStyles.buttonAprobar}
                  onPress={() => {
                    ValidaUsuario();
                  }}>
                  <Text style={loginStyles.buttonText}>Guardar Cambio</Text>
                </TouchableOpacity>
              </View>
              <View>
                <Button
                  onPress={() => setModalVisible(!setModalVisible)}
                  title="Cancelar"
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </Modal>
    </>
  );
}
