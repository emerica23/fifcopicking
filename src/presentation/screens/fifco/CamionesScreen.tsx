// GuiasScreen.tsx
import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';
import { FAB } from 'react-native-paper';
import { useCamionStore } from '../../store/auth/camionStore';
import { useShallow } from 'zustand/react/shallow';

type RootStackParamList = {
  CamionesDetalles: { guia: string, nomUsuario: string, camion: string, viaje: string,  muelle: string,zona: string, reasignado: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'CamionesDetalles'>;

const CamionesScreen: React.FC<Props> = ({ navigation }) => {
  const { data, fetchData } = useStore();
  const [loading, setLoading] = useState(false);
  const [nomUsuario, setNomUsuario] = useState<string>('');
  const loadCamiones = useCamionStore( state => state.loadCamiones);

  useEffect(() => {
    const cargarDatosUsuario = async () => {
      const usuario = await StorageAdapter.getItem('userId');
      setNomUsuario(usuario || '');
    };
    cargarDatosUsuario();    
  }, []); // Ejecuta cada vez que `data` cambia
  
  useFocusEffect(  
    useCallback(() => {
      // Lógica para cargar los datos
      const cargarDatos = async () =>{
        if (!nomUsuario) return;
        setLoading(true);
        await fetchData(nomUsuario);
        setLoading(false);
      }    
      cargarDatos();
    }
    , [fetchData, nomUsuario]) // El array vacío asegura que se ejecute cada vez que se vuelve a la pantalla
  );  
  
  // Agrupar datos por GUIA
  const groupedData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.GUIA]) {
        acc[item.GUIA] = {
          CAMION: item.CAMION,
          GUIA: item.GUIA,
          ZONA: item.ZONA,
          // BAHIA: item.BAHIA,
          MUELLE: item.MUELLE,
          VIAJE: item.VIAJE,
          RUTA: item.RUTA,
          REASIGNADO: item.CAMION_REASIG,
          totalCantidad: 0,
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.GUIA].totalCantidad += item.CANTIDAD;
      acc[item.GUIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as { [key: string]: { CAMION: string; GUIA: string; ZONA: string; MUELLE: string; RUTA: string; VIAJE: string; totalCantidad: number; totalCantidadConfirmada: number, REASIGNADO: string } })
  );


  return (
    <>
          <FAB 
            style={{ 
              position: 'absolute', 
              right: 20, 
              bottom: 80, 
              backgroundColor: '#0056b3'               
            }}
            label='Recargar'
            theme={{ colors: { primary: 'white' } }}
            color='white'
            onPress={() => {
              setLoading(true);
              StorageAdapter.getItem('userId').then(nomUsuario => {
                loadCamiones(nomUsuario).finally(() => setLoading(false));
              });
            }}
          />

    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#ffffff" />
        
      ) : 
      (
        <FlatList
          data={groupedData}
        keyExtractor={(item) => item.GUIA}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemContainer}
            onPress={() => navigation.navigate('CamionesDetalles', 
              { guia: item.GUIA, nomUsuario:nomUsuario, camion: item.CAMION, total: item.totalCantidadConfirmada, zona: item.ZONA, muelle: item.MUELLE, viaje: item.VIAJE, reasignado: item.REASIGNADO} )}
          >
            <Text style={styles.title}>Camion: {item.CAMION}</Text>
            <Text style={styles.title}>Guía: {item.GUIA}</Text>
            <View style={{justifyContent:'space-around', flexDirection:'row'}}>
              <Text style={styles.texto}>ZONA: {item.ZONA}</Text>
              <Text style={styles.texto}>MUELLE: {item.MUELLE}</Text>
              <Text style={styles.texto}>RUTA: {item.RUTA}</Text>
              <Text style={styles.texto}>VIAJE: {item.VIAJE}</Text>
            </View>
            <View>
            <Text style={styles.texto}>Total CANTIDAD: {item.totalCantidad.toFixed(2)}</Text>
            <Text style={styles.texto}>Total CANTIDAD CONFIRMADA: {item.totalCantidadConfirmada.toFixed(2)}</Text>
            </View>          
          </TouchableOpacity>
          )}
        />
    )
  }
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

export default CamionesScreen;

