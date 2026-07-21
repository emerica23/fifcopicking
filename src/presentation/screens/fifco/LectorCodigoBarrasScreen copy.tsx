import React, { useState, useRef, useCallback } from 'react';
import { View, Text, ActivityIndicator, Keyboard, Alert, TextInput, StyleSheet } from 'react-native';
import { useTiqueteCbPendientesStore } from './storeTiquetesPendientes';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';

type RootStackParamList = {
  DetallesTiquetesCb: { data: any[] };
  DetallesPendientesCb: { data: any[] };
  LectorCodigoBarras: { skipCheck?: boolean; ts?: number };
};

type Props = NativeStackScreenProps<RootStackParamList, 'LectorCodigoBarras'>;

const LectorCodigoBarrasScreen: React.FC<Props> = ({ navigation }) => {
  const { fetchData, loading, error } = useTiqueteCbPendientesStore();
  const route = useRoute();
  const [nomUsuario, setNomUsuario] = useState<string>('');
  const [textValue, setTextValue] = useState('');
  const [mensaje, setMensaje] = useState('');
  const codigoBarrasRef = useRef<TextInput>(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;
      const run = async () => {
        const routeParams = (route as any).params;
        const skip =
          routeParams?.skipCheck === true ||
          routeParams?.params?.skipCheck === true; // 👈 cubre el caso anidado
        console.log("Parámetro skipCheck:", route.params);
        console.log("Skip:", skip);
      if (skip) {
        console.log("Omitiendo validación y mostrando escaneo");
        // Limpiamos params para que la próxima vez valide
        //navigation.setParams({ skipCheck: undefined });
        // Preparamos la pantalla de escaneo
        setTextValue('');
        setMensaje('');
        codigoBarrasRef.current?.focus();
        return; // 👈 Importante: no seguimos a la validación
      }
        try {
          const usuario = await StorageAdapter.getItem('userId');
          if (!usuario) return;

          setNomUsuario(usuario);
          codigoBarrasRef.current?.focus();

          const { data: pendientes } = await fetchData(usuario);
          if (isActive && pendientes.length > 0) {
            navigation.navigate('DetallesPendientesCb', { data: pendientes });
          }
        } catch (e) {
          console.error('Error al verificar tiquetes pendientes:', e);
        }
      };

      run();

      return () => {
        isActive = false;
      };
    }, [fetchData, navigation, (route as any).params?.skipCheck, (route as any).params?.ts])
  );

  const showProductos = useCallback(
    async (guia: string) => {
      setMensaje('');
      const { mensaje: estado, data } = await fetchData(nomUsuario, guia);

      if (!data || data.length === 0) {
        Alert.alert('Error', estado || 'No se encontraron datos.');
        setTextValue('');
        return;
      }

      if (estado === 'Este tiquete ya está asignado') {
        Alert.alert(estado, `Asignado a: ${data[0].ENAME}`);
        setTextValue('');
      } else if (estado === 'Cola ya alcanzó el tope') {
        Alert.alert(estado);
        setTextValue('');
      } else {
        navigation.navigate('DetallesTiquetesCb', { data });
      }
    },
    [nomUsuario, fetchData, navigation]
  );

  const onSearch = async () => {
    Keyboard.dismiss();
    if (textValue.trim()) {
      await showProductos(textValue.trim());
    } else {
      Alert.alert('Error', 'Debe ingresar un número de tiquete!');
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" />
      ) : (
        <View style={styles.globalMargin}>
          <Text style={styles.label}>Código de Barras:</Text>
          <TextInput
            ref={codigoBarrasRef}
            keyboardType="numeric"
            style={styles.textInput}
            maxLength={15}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
            value={textValue}
            onChangeText={setTextValue}
            onSubmitEditing={onSearch}
          />
          {mensaje ? <Text style={styles.errorMessage}>{mensaje}</Text> : null}
          {error ? <Text style={styles.errorMessage}>{error}</Text> : null}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', justifyContent: 'center' },
  globalMargin: { padding: 10 },
  textInput: {
    fontSize: 20,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 20,
  },
  label: { fontSize: 20, color: '#007AFF', fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  errorMessage: { color: 'red', textAlign: 'center' },
});

export default LectorCodigoBarrasScreen;
