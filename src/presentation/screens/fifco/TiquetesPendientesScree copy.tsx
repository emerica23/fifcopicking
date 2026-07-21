// GuiasScreen.tsx
import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Button } from 'react-native';
// import { useStore } from './store';
import { useTiqueteStore } from './storeTiquete';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';
import { FAB } from 'react-native-paper';
import { useTiqueteCbPendientesStore } from './storeTiquetesPendientes';


type RootStackParamList = {
  DetallesTiquetesCb: { data: any[] };
  'Lector Codigo Barras': {
    screen: 'LectorCodigoBarras';
    params?: { skipCheck?: boolean; ts?: number };
  };
};

type Props = NativeStackScreenProps<RootStackParamList, 'DetallesTiquetesCb'>;

const TiquetesPendientesScreen: React.FC<Props> = ({ navigation }) => {
  const { data, fetchData } = useTiqueteCbPendientesStore();
  const [loading, setLoading] = useState(false);
  const [nomUsuario, setNomUsuario] = useState<string>('');
  const [skipCheck, setSkipCheck] = useState(false);
  const [hasPending, setHasPending] = useState(true); // 👈 Nuevo estado

  useEffect(() => {
    
    const cargarDatosUsuario = async () => {
      const usuario = await StorageAdapter.getItem('userId');
      setNomUsuario(usuario || '');
    };
    cargarDatosUsuario();    
  }, []); // Ejecuta cada vez que `data` cambia

  useFocusEffect(
    useCallback(() => {
      const cargarTodo = async () => {
        setLoading(true);
        const usuario = await StorageAdapter.getItem('userId');
        setNomUsuario(usuario || '');
        if (usuario) {
          await fetchData(usuario);
        }
        setLoading(false);
      };
      cargarTodo();
    }, [fetchData])
  );

  // Agrupar datos por GUIA
  const groupedData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.GUIA]) {
        acc[item.GUIA] = {
          CAMION: item.CAMION,
          GUIA: item.GUIA,
          ZONA: item.ZONA,
          OT: item.OT,
          // BAHIA: item.BAHIA,
          REASIGNADO:item.REASIGNADO,          
          VIAJE: item.VIAJE,
          RUTA: item.RUTA,
          totalCantidad: 0,
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.GUIA].totalCantidad += item.CANTIDAD;
      acc[item.GUIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as { [key: string]: { CAMION: string; GUIA: string; ZONA: string; MUELLE: string; RUTA: string; VIAJE: string; totalCantidad: number; totalCantidadConfirmada: number } })
  );

  return (
    <>    
      <FAB 
        style={{ 
          position:'absolute',
          right: 20,
          bottom: 80,
          backgroundColor:'#0056b3'
        }}
        label='Recargar'
        theme={{ colors: { primary: 'white' } }}
        color='white'
        onPress={() => {
          if (!nomUsuario) return;
          setLoading(true);
          fetchData(nomUsuario).finally(() => setLoading(false));
        }}
      />

    <View style={styles.container}>
      <Button
        title="Escanear nuevo tiquete"
        onPress={() =>          
          navigation.navigate('Lector Codigo Barras', {
            screen: 'LectorCodigoBarras',
            params: { skipCheck: true, ts: Date.now() }, // 👈 omite una vez
          })
        }
      />
      {loading ? (
        <ActivityIndicator size="large" color="#ffffff" />
        
      ) : groupedData.length === 0 ? (
        <Text style={styles.noDataText}>No hay datos disponibles!</Text>
      ) : (
    <FlatList
      data={groupedData}
      keyExtractor={(item) => item.GUIA}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => navigation.navigate('DetallesTiquetesCb', 
            { guia: item.GUIA, nomUsuario: nomUsuario, camion: item.CAMION, total: item.totalCantidadConfirmada, zona: item.ZONA})}
        >
          <Text style={styles.title}>Orden Transporte: {item.OT}</Text>
          <Text style={styles.title}>Camion: {item.CAMION}</Text>
          <View style={{justifyContent:'space-around', flexDirection:'row'}}>
            <Text style={styles.texto}>ZONA: {item.ZONA}</Text>
            <Text style={styles.texto}>RUTA: {item.RUTA}</Text>
          </View>
          <View>
          <Text style={styles.texto}>Total CANTIDAD: {item.totalCantidad}</Text>
          <Text style={styles.texto}>Total CANTIDAD CONFIRMADA: {item.totalCantidadConfirmada}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  )}
    </View>
    </>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'blue',
    backgroundColor:'white',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color:'black',
  },
  texto: {
    fontSize: 15,
    color:'black',
  },
  noDataText: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
    marginTop: 20,
  },  
});

export default TiquetesPendientesScreen;

