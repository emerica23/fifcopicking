import {StackScreenProps} from '@react-navigation/stack';
import {NavigationActions} from 'react-navigation';
import React, {useEffect, useRef, useState, useContext, useReducer} from 'react';
import TcpSocket from 'react-native-tcp-socket';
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
} from 'react-native';
import {Divider} from 'react-native-paper';
// import {ProductsStackParams} from '../navigator/ProductsNavigator';
import {MolidadStackParams} from '../navigator/ModalidadNavigator';
import {styles} from '../theme/appTheme';
import Icon from 'react-native-vector-icons/Ionicons';
import {AnulacionResponse, Ubicacion} from '../interfaces/appInterfaces';
import {AuthContext} from '../context/AuthContext';
import {loginStyles} from '../theme/loginTheme';

import fifcoApi from '../api/fifcoApi';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import { WhiteLogo } from '../components/WhiteLogo';
import { USUARIO, CLAVE, RUTA } from "@env";


interface Props
  extends StackScreenProps<any, any> {}

export const ChequeoTiquetesScreen = ({navigation, route}: Props) => {
  const {nomUsuario} = route.params;
  
  const isFocused = useIsFocused();
  const {user, logOut} = useContext(AuthContext);

  const navigator = useNavigation();

  // const {ubicacion = Ubicacion} = route.params;
  const {ubicacion, setUbicacion} = useState(null);
  const [textValue, setTextValue] = useState('');
  const [myUbicacion, setMyUbicacion] = useState<Ubicacion>(ubicacion);

  const ubicacionRef = useRef();

  const ClearData = () => {
    setMyUbicacion(null);
    setTextValue('');
    return true;
  };

  useEffect(() => {
    ClearData();
  }, [isFocused]);


  const ConfirmarLogout = () => {
    return Alert.alert('Salir', 'Desea salir de la App de Fifco', [
      {
        text: 'No',
        size: 18,
        onPress: () => {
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

    return (
      <View style={loginStyles.formContainer}>
        <WhiteLogo/>
        <View style={loginStyles.formSubContainer}>
          <View>
            <Text style={{...loginStyles.buttonTextGrande, marginBottom:60}}>Chequeo de tiquetes</Text>
          </View>
          <View>
            <TouchableOpacity
              activeOpacity={0.8}
              style={loginStyles.buttonNavegar}
              onPress={() => {
                navigation.setOptions({title: 'Asignación automática'});
                navigation.navigate('AsignacionAutomaticaScreen',{nomUsuario});
              }}>
              <Text style={loginStyles.buttonTextMediano}>Asignación automática</Text>
            </TouchableOpacity>
          </View>

          <View>
            <TouchableOpacity
                activeOpacity={0.8}
                style={loginStyles.buttonNavegar}
                onPress={() => {
                  navigator.navigate('LectorCodigoBarrasScreen',{nomUsuario});
                }}>
                <Text style={loginStyles.buttonTextMediano}>Lector código barras</Text>
              </TouchableOpacity>
          </View>
          <View>
            <TouchableOpacity
              activeOpacity={0.8}
              style={loginStyles.buttonRegresar}
              onPress={() => {
                navigator.navigate("ModalidadScreen",{nomUsuario});
              }}>
              <Text style={loginStyles.buttonTextPequeno}>Regresar</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    );
};

const myStyle = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems:'center',
    height: 600,
    width: 400,
    backgroundColor:'#002983'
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
    flex: 1,
    fontSize: 18,
  },
  activityContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
