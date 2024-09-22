import {StackScreenProps} from '@react-navigation/stack';
import {NavigationActions} from 'react-navigation';
import React, {useEffect, useRef, useState, useContext} from 'react';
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
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import {styles} from '../theme/appTheme';
import Icon from 'react-native-vector-icons/Ionicons';
import {AnulacionResponse, Ubicacion} from '../interfaces/appInterfaces';
import {AuthContext} from '../context/AuthContext';
import {loginStyles} from '../theme/loginTheme';

import fifcoApi from '../api/fifcoApi';
import {useIsFocused} from '@react-navigation/native';

interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

export const ProductScreen = ({navigation}: Props) => {
  const isFocused = useIsFocused();
  const {user, logOut} = useContext(AuthContext);

  // const {ubicacion = Ubicacion} = route.params;
  const {ubicacion, setUbicacion} = useState(null);
  const [textValue, setTextValue] = useState('');
  const [myUbicacion, setMyUbicacion] = useState<Ubicacion>(ubicacion);

  const ubicacionRef = useRef();

  const ClearData = () => {
    setMyUbicacion(null);
    setTextValue('');
    ubicacionRef.current.focus();
    return true;
  };

  useEffect(() => {
    ClearData();
  }, [isFocused]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          activeOpacity={0.8}
          style={loginStyles.buttonMed}
          onPress={() => ClearData()}>
          <Text style={loginStyles.buttonTextMed}>Nueva</Text>
          <Icon name="refresh-circle-outline" size={30} />
        </TouchableOpacity>
      ),
      title: 'Busqueda de productos',
    });
    ClearData();
  }, []);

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

  const onSearch = async () => {
    Keyboard.dismiss();

    const resp = await fifcoApi.get<AnulacionResponse>(
      '/ubicacion/' + textValue + '/username/' + user?.username,
    );
    let valores = [];
    valores = resp.data.resultado.split('<line>');

    if (valores[0] != '0') {
      const newUbicacion = null;

      // navigation.navigate('SearchScreen');
      Alert.alert('Mensaje', valores[1]);
      ClearData();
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
      setMyUbicacion(newUbicacion);
      setTextValue('');
      ubicacionRef.current.focus();
      221;
    }
  };

  if (myUbicacion !== null && myUbicacion) {
    return (
      <ScrollView style={{flex: 1, marginVertical: 5}}>
        <View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={loginStyles.buttonMed}
            // onPress={() => navigation.navigate('LogoutScreen')}>
            onPress={() => {
              ConfirmarLogout();
            }}>
            <Text style={loginStyles.buttonTextMed}>Salir</Text>
            <Icon name="log-out" size={30} />
          </TouchableOpacity>
        </View>
        <View style={myStyle.textBackground}>
          <TextInput
            autoFocus={true}
            ref={ubicacionRef}
            placeholder="Código de barras"
            style={{
              ...myStyle.textInput,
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
        <View style={{marginBottom: 10, flexDirection: 'row', marginTop: 10}}>
          <Text style={styles.labelRed}>Código de Barras</Text>
          <Text id="id" style={styles.labelItem}>
            {myUbicacion.codigoBarras}
          </Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Centro</Text>
          <Text id="Centro" style={styles.labelItem}>
            {myUbicacion.centro}
          </Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Almacén</Text>
          <Text style={styles.labelItem}>{myUbicacion.almacen}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Lote</Text>
          <Text style={styles.labelItem}>{myUbicacion.lote}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Módulo</Text>
          <Text style={styles.labelItem}>{myUbicacion.modulo}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Fila</Text>
          <Text style={styles.labelItem}>{myUbicacion.fila}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Posicion</Text>
          <Text style={styles.labelItem}>{myUbicacion.posicion}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Altura</Text>
          <Text style={styles.labelItem}>{myUbicacion.altura}</Text>
        </View>
        <Divider style={{backgroundColor: 'resd', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Código Superior De Material</Text>
          <Text style={styles.labelItem}>
            {myUbicacion.codigoSuperiorMaterial}
          </Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10}}>
          <Text style={styles.labelRed}>Descripción Material Superior</Text>
          <Text style={styles.labelItem}>
            {myUbicacion.descripcionMaterialSuperior}
          </Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Código Material Envase</Text>
          <Text style={styles.labelItem}>
            {myUbicacion.codigoMaterialEnvase}
          </Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10}}>
          <Text style={styles.labelRed}>Descripción Envase</Text>
          <Text style={styles.labelItem}>{myUbicacion.descripcionEnvase}</Text>
          <Divider style={{backgroundColor: 'red', marginBottom: 2}} />
        </View>

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Color Material</Text>
          <Text style={styles.labelItem}>{myUbicacion.colorMaterial}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Cantidad</Text>
          <Text style={styles.labelItem}>{myUbicacion.cantidad}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Unidad Medida</Text>
          <Text style={styles.labelItem}>{myUbicacion.unidadMedida}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Condición</Text>
          <Text style={styles.labelItem}>{myUbicacion.condicion}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Estado</Text>
          <Text style={styles.labelItem}>{myUbicacion.estado}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Proceso</Text>
          <Text style={styles.labelItem}>{myUbicacion.proceso}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />

        <View style={{marginBottom: 10, flexDirection: 'row'}}>
          <Text style={styles.labelRed}>Tipo Stock</Text>
          <Text style={styles.labelItem}>{myUbicacion.tipoStock}</Text>
        </View>
        <Divider style={{backgroundColor: 'red', marginBottom: 2}} />
      </ScrollView>
    );
  } else {
    return (
      <ScrollView style={{flex: 1, marginVertical: 5}}>
        <View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={loginStyles.buttonMed}
            onPress={() => {
              ConfirmarLogout();
            }}>
            <Text style={loginStyles.buttonTextMed}>Salir</Text>
            <Icon name="log-out" size={30} />
          </TouchableOpacity>
        </View>

        <View style={myStyle.textBackground}>
          <TextInput
            placeholder="Código de barras"
            style={{
              ...myStyle.textInput,
              top: Platform.OS === 'ios' ? 0 : 2,
            }}
            autoFocus={true}
            ref={ubicacionRef}
            autoCapitalize="none"
            autoCorrect={false}
            value={textValue}
            onChangeText={setTextValue}
            onSubmitEditing={() => onSearch()}
          />
          <Icon name="search-outline" color="grey" size={30} />
        </View>
        <View>
          <></>
        </View>
      </ScrollView>
    );
  }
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
    flex: 1,
    fontSize: 18,
  },
  activityContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
