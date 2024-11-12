// DetallesScreen.tsx
import React from 'react';
import {
  View,
  Text,
  SectionList,
  TextInput,
  Alert,
  StyleSheet,
} from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Detalles: { guia: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Detalles'>;

const DetallesScreen: React.FC<Props> = ({ route }) => {
  const { guia } = route.params;
  const { data, updateCantidadConfirmada } = useStore();

  // Filtrar datos de la guía seleccionada
  const guiaData = data.filter((item) => item.GUIA === guia);

  // Agrupar por BAHIA
  const groupedData = Object.values(
    guiaData.reduce((acc, item) => {
      if (!acc[item.BAHIA]) {
        acc[item.BAHIA] = {
          title: `BAHIA: ${item.BAHIA}`,
          totalCantidadConfirmada: 0,
          data: [],
        };
      }
      acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      acc[item.BAHIA].data.push(item);
      return acc;
    }, {} as { [key: string]: { title: string; totalCantidadConfirmada: number; data: typeof guiaData } })
  );

  const handleConfirmQuantity = (item: typeof guiaData[0], newQuantity: number) => {
    if (newQuantity < item.CANTIDAD) {
      Alert.alert(
        'Confirmación',
        'La cantidad ingresada es menor a la cantidad original. ¿Desea continuar?',
        [
          {
            text: 'Cancelar',
            style: 'cancel',
          },
          {
            text: 'Confirmar',
            onPress: () => updateCantidadConfirmada(item.GUIA, item.MATNR, newQuantity),
          },
        ]
      );
    } else {
      updateCantidadConfirmada(item.GUIA, item.MATNR, newQuantity);
    }
  };

  return (
    <SectionList
      sections={groupedData}
      keyExtractor={(item) => item.MATNR}
      renderSectionHeader={({ section }) => (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <Text>Total CANTIDADCONFIRMADA: {section.totalCantidadConfirmada}</Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View style={styles.itemContainer}>
          <Text>MATNR: {item.MATNR}</Text>
          <Text>MAKTX: {item.MAKTX}</Text>
          <Text>CANTIDAD: {item.CANTIDAD}</Text>
          <TextInput
            style={styles.input}
            defaultValue={item.CANTIDADCONFIRMADA.toString()}
            keyboardType="numeric"
            onEndEditing={(e) =>
              handleConfirmQuantity(item, parseFloat(e.nativeEvent.text))
            }
          />
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    padding: 10,
    backgroundColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginTop: 5,
    paddingHorizontal: 10,
  },
});

export default DetallesScreen;
