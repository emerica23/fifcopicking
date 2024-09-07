import React, {useContext, useState} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StackScreenProps} from '@react-navigation/stack';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {BackGround} from '../components/BackGround';
import {WhiteLogo} from '../components/WhiteLogo';
import {useForm} from '../hooks/useForm';
import {colores, styles} from '../theme/appTheme';
import {loginStyles} from '../theme/loginTheme';
import {AuthContext} from '../context/AuthContext';
import Icon from 'react-native-vector-icons/Ionicons';
import { globalStyles } from '../config/theme/theme';
const [nombreUsuario,setNombreUsuario] = useState('');
const [clave,setClave] = useState('');

export const SettingsScreen = () => {
  const insets = useSafeAreaInsets();

  const {authState} = useContext(AuthContext);

  const probrarConexion =() =>{
    Alert.alert('Ingreso',nombreUsuario);
  }

  return (
    <View
      style={{
        ...styles.globalMargin,
        marginTop: insets.top + 20,
        backgroundColor:"#002983"
      }}>
      {/* {authState.favoriteIcon && (
        <Icon
          name={authState.favoriteIcon}
          size={150}
          color={colores.primary}
        />
      )} */}
      <Text style={{...loginStyles.label, color:'white'}}>Configuración Conexion al API</Text>

      {/* <Text>Authentication: {JSON.stringify(authState, null, 4)}</Text> */}

      {/* <Text style={loginStyles.label}>Usuario</Text> */}
      <TextInput
        placeholderTextColor="black"
        underlineColorAndroid="red"
        autoCorrect={false}
      />

      <Text style={loginStyles.label}>Usuario conexion al API</Text>
      <TextInput
        autoFocus={true}
        placeholder="Usuario"
        placeholderTextColor="black"
        keyboardType="name-phone-pad"
        underlineColorAndroid="red"
        style={[
          loginStyles.inputField,
          Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
        ]}
        selectionColor="white"
        autoCapitalize="none"
        autoCorrect={false}
        value={nombreUsuario}
        onChangeText={(valor) => setNombreUsuario(valor)}
      />

      <Text style={loginStyles.label}>Clave conexion al API</Text>
      <TextInput
        placeholder="Clave"
        placeholderTextColor="black"
        keyboardType="name-phone-pad"
        underlineColorAndroid="red"
        style={[
          loginStyles.inputField,
          Platform.OS === 'ios' && loginStyles.inputFieldsIOS,
        ]}
        selectionColor="white"
        autoCapitalize="none"
        autoCorrect={false}
        value={clave}
        onChangeText={(valor) => setClave(valor)}
      />


      <Text style={{...styles.small_title, color:'white'}}>
        Configuración para acceder al API
      </Text>

      <View>
        <TouchableOpacity activeOpacity={0.8}
          onPress={()=> {
            probrarConexion();
          }}
        >
          <Text style={loginStyles.button}>Probar Conexión </Text>
        </TouchableOpacity>
      </View>
      <TextInput
        placeholderTextColor="black"
        underlineColorAndroid="red"
        autoCorrect={false}
      />

      <View style={{marginTop:20, marginBottom:30}}>
        <TouchableOpacity activeOpacity={0.8}
          onPress={()=> {
            probrarConexion();
          }}
        >
          <Text style={loginStyles.button}>Guardar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
