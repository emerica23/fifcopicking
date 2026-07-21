// GuiasScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Detalles: { guia: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Detalles'>;

const GuiasScreen: React.FC<Props> = ({ navigation }) => {
  
  const { data, fetchData } = useStore();

  // Agregar un useEffect para escuchar cambios en el store
  useEffect(() => {
      fetchData('00005339');
      console.log('Estado del store:', data); // Muestra el contenido actual del store en la consola
  }, []); // Ejecuta cada vez que `data` cambia
  
  
  // Agrupar datos por GUIA
  const groupedData = Object.values(
    data.reduce((acc, item) => {
      if (!acc[item.GUIA]) {
        acc[item.GUIA] = {
          GUIA: item.GUIA,
          ZONA: item.ZONA,
          BAHIA: item.BAHIA,
          totalCantidad: 0,
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.GUIA].totalCantidad += item.CANTIDAD;
      acc[item.GUIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as { [key: string]: { GUIA: string; ZONA: string; BAHIA: string; totalCantidad: number; totalCantidadConfirmada: number } })
  );

  return (
    <FlatList
      data={groupedData}
      keyExtractor={(item) => item.GUIA}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.itemContainer}
          onPress={() => navigation.navigate('Detalles', { guia: item.GUIA })}
        >
          <Text style={styles.title}>Guía: {item.GUIA}</Text>
          <Text>ZONA: {item.ZONA}</Text>
          <Text>BAHIA: {item.BAHIA}</Text>
          <Text>Total CANTIDAD: {item.totalCantidad}</Text>
          <Text>Total CANTIDAD CONFIRMADA: {item.totalCantidadConfirmada}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GuiasScreen;
