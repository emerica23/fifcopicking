import React, { useState, useRef, useCallback, useEffect } from 'react';
import { View, Text, ActivityIndicator, Keyboard, Alert, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useTiqueteCbPendientesStore } from './storeTiquetesPendientes';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';

type RootStackParamList = {
  DetallesPendientesCb: { data: any[] };
  DetallesTiquetesCb: { dataRecibida: any[], ot: string, usuario?: string };
  LectorCodigoBarras: { skipCheck?: boolean; ts?: number };
};

type Props = NativeStackScreenProps<RootStackParamList, 'LectorCodigoBarras'>;

const LectorCodigoBarrasScreen: React.FC<Props> = ({ navigation }) => {
  const { fetchData, loading, error, data } = useTiqueteCbPendientesStore();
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
        setTextValue('');

        const skip =
          routeParams?.skipCheck === true ||
          routeParams?.params?.skipCheck === true;

        if (skip) {
          navigation.setParams({ skipCheck: undefined });
          setTextValue('');
          setMensaje('');
          codigoBarrasRef.current?.focus();
          return;
        }

        try {
          const usuario = await StorageAdapter.getItem('userId');
          if (!usuario) return;

          setNomUsuario(usuario);
          codigoBarrasRef.current?.focus();

          await fetchData(usuario);
        } catch (e) {
          console.error('Error al verificar tiquetes pendientes:', e);
        }
      };

      run();

      return () => {
        isActive = false;
      };
    }, [fetchData, navigation, route])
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
      
      const dataConOt = data.map((item: any) => ({
        ...item,
        OT: guia,
      }));      
      //navigation.navigate('DetallesPendientesCb', { data });
      navigation.navigate('DetallesTiquetesCb', { dataRecibida:dataConOt, ot:guia, usuario:nomUsuario });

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

  const groupedData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.OT]) {
        acc[item.OT] = {
          CAMION: item.CAMION,
          GUIA: item.GUIA,
          ZONA: item.ZONA,
          OT: item.OT,
          REASIGNADO: item.REASIGNADO,
          VIAJE: item.VIAJE,
          RUTA: item.RUTA,
          totalCantidad: 0,
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.OT].totalCantidad += item.CANTIDAD;
      acc[item.OT].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as Record<string, any>)
  );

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
          <Text style={{ textAlign: 'center', marginBottom: 10, fontSize: 20 }}>
            {groupedData.length > 0
              ? `Ordenes Pendientes: ${groupedData.length}`
              : 'No hay tiquetes pendientes'}
          </Text>
          <FlatList
            data={groupedData}
            keyExtractor={(item) => item.OT}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.itemContainer}

                onPress={() => {
                  const tiquetesFiltrados = data.filter(tiquete => tiquete.OT === item.OT); 
                  navigation.navigate('DetallesTiquetesCb', { dataRecibida:tiquetesFiltrados, ot: item.OT, usuario:nomUsuario })}
                }
              >
                <Text style={styles.title}>Orden Transporte: {item.OT}</Text>
                <Text style={styles.title}>Camión: {item.CAMION}</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.texto}>ZONA: {item.ZONA}</Text>
                  <Text style={styles.texto}>RUTA: {item.RUTA}</Text>
                </View>
                <Text style={styles.texto}>Total: {item.totalCantidad}</Text>
                <Text style={styles.texto}>Confirmado: {item.totalCantidadConfirmada}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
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
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'blue',
    backgroundColor: 'white',
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: 'bold', color: 'black' },
  texto: { fontSize: 15, color: 'black' },
});

export default LectorCodigoBarrasScreen;
