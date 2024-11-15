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

interface Props
  extends StackScreenProps<MolidadStackParams, 'ChequeoTiquetesScreen'> {}

export const LectorCodigoBarrasScreen = ({ navigation, route }: Props) => {
  const loadCamiones = useTarimaStore(useShallow(state => state.loadCamiones));
  const { camiones } = useTarimaStore(useShallow(state => state.camiones));
  const getTotalUnidades = useTarimaStore(state => state.getTotalUnidades);
  const { getDetallesPorGuia } = useTarimaStore();
  const isFocused = useIsFocused();

  const [textValue, setTextValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [nomUsuario, setNomUsuario] = useState<string>('');

  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete);
  const ubicacionRef = useRef();

  const clearData = () => setTextValue('');

  const cargarDatosUsuario = async () => {
    const usuario = await StorageAdapter.getItem('userId');
    setNomUsuario(usuario || '');
    await loadCamiones(usuario);
    setLoading(false);
  };

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
    cargarDatosUsuario();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const cargarDatos = async () => {
        setLoading(true);
        await loadCamiones(nomUsuario);
        setLoading(false);
      };
      cargarDatos();
    }, [loadCamiones])
  );

  const onSearch = async () => {
    Keyboard.dismiss();
    if (textValue) {
      showProductos(textValue);
    } else {
      Alert.alert("Error", "Debe ingresar un numero de tiquete!");
    }
  };

  const filterCamionByGuia = async (guia: string) => camiones?.filter(item => item.guia === guia);
  const filterDataByGuia = (guia: string) => getDetallesPorGuia(guia).filter(item => item.guia === guia);

  const showProductos = async (guia: string) => {
    const item = await filterCamionByGuia(guia);
    const dataDetalle = filterDataByGuia(guia);
    if (item && dataDetalle) {
      navigation.navigate('DetalleTiqueteCamionScreen', { nomUsuario, item, dataDetalle });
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
