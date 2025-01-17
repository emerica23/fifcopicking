import Barcode from 'react-native-barcode-builder';
import axios from 'axios';

import { StackScreenProps } from '@react-navigation/stack';
import { NavigationActions } from 'react-navigation';
import React, { useEffect, useRef, useState, useCallback } from 'react';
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
import { Divider } from 'react-native-paper';
import { MolidadStackParams } from '../navigator/ModalidadNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import { loginStyles } from '../theme/loginTheme';
import { encode } from 'base-64';
import { DetalleItem } from '../interfaces/appInterfaces';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { styles } from '../../../theme/appTheme';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';
import { useTarimaStore } from '../../store/auth/tarimasStore';
import { useShallow } from 'zustand/react/shallow';
import { useTiqueteStore } from '../../../store/tiquete-store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  DetallesTiquetes: { guia: string, nomUsuario: string, camion: string, total:number, zona:string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'DetallesTiquetes'>;

// interface Props
//   extends StackScreenProps<MolidadStackParams, 'ChequeoTiquetesScreen'> {}

  export const LectorCodigoBarrasScreen = ({ navigation, route }: Props) => {
  const loadCamiones = useTarimaStore(state => state.loadCamiones);
  const camiones = useTarimaStore(state => state.camiones);
  const getTotalUnidades = useTarimaStore(state => state.getTotalUnidades);
  const { getDetallesPorGuia } = useTarimaStore();
  const isFocused = useIsFocused();

  const [textValue, setTextValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [nomUsuario, setNomUsuario] = useState<string>('00000769');

  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete);
  const ubicacionRef = useRef();

  const clearData = () => setTextValue('');

  const cargarDatosUsuario = async () => {
    const usuario = await StorageAdapter.getItem('userId');
    const usuarioFinal = usuario || '00000769';    
    setNomUsuario(usuarioFinal);
    try {
      await loadCamiones(usuarioFinal);
      console.log('Camiones cargados:', camiones); // Confirma si los datos están disponibles
    } catch (error) {
      console.error('Error cargando camiones:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
    // cargarDatosUsuario();
  }, []);

  useEffect(() => {
    // console.log('Estado inicial de camiones:', camiones);
  }, [camiones]);

  useFocusEffect(
    useCallback(() => {
      const cargarDatos = async () => {
        // console.log('Antes de cargar camiones:', camiones); // Antes de la carga
        setLoading(true);
        await loadCamiones(nomUsuario);
        // console.log('Camiones cargados....',camiones);        
        // console.log('Después de cargar camiones:', camiones); // Después de la carga
        setLoading(false);
      };
      cargarDatos();
    }, [loadCamiones, nomUsuario])
  );

  const onSearch = async () => {
    Keyboard.dismiss();
    if (textValue) {
      showProductos(textValue);
    } else {
      Alert.alert("Error", "Debe ingresar un numero de tiquete!");
    }
  };

  const filterCamionByGuia = (guia: string) => {
    if (!camiones || camiones.lenght ===0){
      console.warn('Camiones no esta definido o esta vacio');
      return [];
    }
    return camiones.filter(item => item.GUIA === guia);
  };

  const filterDataByGuia = (guia: string) => getDetallesPorGuia(guia); // Ya retorna solo los detalles de la guía  
  // const filterDataByGuia = (guia: string) => getDetallesPorGuia(guia).filter(item => item.guia === guia);

  const showProductos = async (guia: string) => {

    if (!camiones || camiones.length === 0) {
      Alert.alert('Error', 'Los datos de camiones no se han cargado aún.');
      return;
    }
  
    const item = filterCamionByGuia(guia);
    const dataDetalle = filterDataByGuia(guia);
    console.log("Cantidad de items", item.length)
    console.log("Cantidad de items detalle", dataDetalle.length)
    // if (item.lenght > 0 && dataDetalle.length > 0 ) {
    if (item.length > 0) {
      // navigation.navigate('TiquetesDetallesScreen', { nomUsuario, item, dataDetalle });
      console.log("DATOS DEL ITEM PARA PASARLO AL TIQUETE", item);
      console.log("GUIA", item[0].GUIA);

      // EN EL SCREEN DETALLE TIQUETE
      navigation.navigate('DetallesTiquetes', 
        { guia: item[0].GUIA, nomUsuario: nomUsuario, camion: item[0].CAMION, total: item[0].totalCantidadConfirmada, zona: item[0].ZONA}
      )
    } else {
      Alert.alert(`Tiquete ${guia}`, "No se encontró información asociada al tiquete");
    }
  };

  return (
    <KeyboardAvoidingView>
      <ScrollView>
        <View style={styles.globalMargin}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {/* Colocar componente de código de barras aquí */}
          </View>
          <View style={myStyle.codigoBarrasInput}>
            <Text style={myStyle.label}>Código de barras:</Text>
            <TextInput
              keyboardType="numeric"
              style={{ fontSize: 20, textAlign: 'center' }}
              maxLength={15}
              autoFocus={true}
              autoCapitalize="none"
              autoCorrect={false}
              value={textValue}
              onChangeText={setTextValue}
              onSubmitEditing={onSearch}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const myStyle = StyleSheet.create({
  textInput: {
    marginTop: 10,
    fontSize: 18,
    borderRadius: 30,
    borderWidth: 2,
    margin: 12,
  },
  codigoBarrasInput: {
    fontSize: 18,
    height: 200,
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 2,
    marginTop: 10,
    marginBottom: 30,
  },
  label: {
    color: 'blue',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
    textAlign: 'center',
  },
});
