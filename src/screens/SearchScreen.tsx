import {StackScreenProps} from '@react-navigation/stack';
import React, {useEffect, useState, useContext} from 'react';
import {
  Keyboard,
  Platform,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import {loginStyles} from '../theme/loginTheme';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {ActivityIndicator} from 'react-native-paper';
import {AnulacionResponse, Ubicacion} from '../interfaces/appInterfaces';
import {AuthContext} from '../context/AuthContext';

import fifcoApi from '../api/fifcoApi';
import {useIsFocused} from '@react-navigation/native';

interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

export const SearchScreen = ({navigation, style}: Props) => {
  const isFocused = useIsFocused();
  const {user} = useContext(AuthContext);

  const [term, setTerm] = useState('');
  const [textValue, setTextValue] = useState('');

  // eslint-disable-next-line prettier/prettier

  const ClearData = () => {
    setTextValue('');
  };

  useEffect(() => {
    ClearData();
  }, [isFocused]);

  useEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity
          activeOpacity={0.8}
          style={loginStyles.buttonMed}
          onPress={() => navigation.navigate('LogoutScreen')}>
          <Text style={loginStyles.buttonTextMed}>Salir</Text>
          <Icon name="log-out" size={30} />
        </TouchableOpacity>
      ),
      headerRight: () => (
        <TouchableOpacity
          activeOpacity={0.8}
          style={loginStyles.buttonMed}
          onPress={() => ClearData()}>
          <Text style={loginStyles.buttonTextMed}>Nueva</Text>
          <Icon name="refresh-circle-outline" size={30} />
        </TouchableOpacity>
      ),
      title: 'Fifco',
    });
    ClearData();
  }, []);

  const onSearch = async () => {
    Keyboard.dismiss();

    const resp = await fifcoApi.get<AnulacionResponse>(
      '/ubicacion/' + textValue + '/username/' + user?.username,
    );
    let valores = [];
    valores = resp.data.resultado.split('<line>');

    if (valores[0] != '0') {
      Alert.alert('Error datos ', valores[1]);
    } else {
      const newUbicacion: Ubicacion = {
        codigoBarras: textValue,
        centro: valores[3],
        almacen: valores[4],
        lote: valores[5],
        modulo: valores[6],
        fila: valores[20],
        posicion: valores[21],
        altura: valores[22],
        codigoSuperiorMaterial: valores[8],
        codigoMaterialEnvase: valores[9],
        descripcionMaterialSuperior: valores[10],
        descripcionEnvase: valores[11],
        colorMaterial: valores[12],
        cantidad: valores[14],
        unidadMedida: valores[15],
        condicion: valores[16],
        estado: valores[17],
        tipoStock: valores[18],
        proceso: valores[19],
      };

      navigation.navigate('ProductScreen', {
        id: textValue,
        ubicacion: newUbicacion,
      });
    }
  };

  return (
    <View
      style={{
        ...styles.container,
        ...(style as any),
      }}>
      <View style={styles.textBackground}>
        <TextInput
          placeholder="Código de barras"
          style={{
            ...styles.textInput,
            top: Platform.OS === 'ios' ? 0 : 2,
          }}
          maxLength={8}
          autoCapitalize="none"
          autoCorrect={false}
          value={textValue}
          onChangeText={setTextValue}
          onSubmitEditing={() => onSearch()}
        />
        <Icon name="search-outline" color="grey" size={30} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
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
    flex: 1,
    fontSize: 18,
  },
  activityContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
