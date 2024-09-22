import {StackScreenProps} from '@react-navigation/stack';
import {NavigationActions} from 'react-navigation';
import React, {useEffect, useRef, useState, useContext} from 'react';
// import TcpSocket from 'react-native-tcp-socket';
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
  Image
} from 'react-native';
// import {Divider} from 'react-native-paper';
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
import { FAB, Title } from "react-native-paper";
import { globalStyles } from '../presentation/theme/global.styles';
import { USUARIO, CLAVE, RUTA} from "@env";


interface Props
  extends StackScreenProps<any, any> {}

export const ModalidadLoginScreen = ({navigation}: Props) => {
  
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


    return (
      <View style={loginStyles.formContainer}>
        <WhiteLogo/>
        <View>
          <Text style={{...loginStyles.buttonTextGrande, marginTop:20,marginBottom:20}}>Bienvenido al App</Text>
        </View>
        <View style={loginStyles.formSubContainer}>
          <View>
            <Text style={{...loginStyles.buttonTextGrande, fontSize:20}}>Iniciar sesión con tu cuenta de</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={loginStyles.buttonNavegar}
              onPress={() => {
                // navigation.setOptions({title: 'Login O365'});
                navigation.navigate('LoginO365Screen');
              }}
              >
              <Image
                source={require('../assets/office365.png')} // Reemplaza con la ruta de tu imagen
                style={{ width: 200, height: 75 }} // Ajusta el tamaño según tus necesidades
              />                
            </TouchableOpacity>

          </View>

          <View>
          <Text style={{...loginStyles.buttonTextGrande, fontSize:20}}>Perteneces a Fifco pero no tienes correo Office365</Text>
            <TouchableOpacity
                activeOpacity={0.8}
                style={loginStyles.buttonNavegar}
                onPress={() => {
                  // navigation.setOptions({title: 'Servicio Interno'});
                  navigator.navigate('LoginScreen');
                }}>
              <Image
                source={require('../assets/fifco-logo.jpg')} // Reemplaza con la ruta de tu imagen
                style={{ width: 250, height: 75, borderRadius:10 }} // Ajusta el tamaño según tus necesidades
              />                                  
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
