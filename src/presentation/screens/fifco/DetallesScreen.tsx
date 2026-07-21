import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Detalles: { guia: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'Detalles'>;

const DetallesScreen: React.FC<Props> = ({ route }) => {
  const { guia } = route.params;
  const { data, updateCantidadConfirmada } = useStore();

  // Estado para manejar la sección expandida
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Filtrar datos por la guía seleccionada y agrupar por BAHIA
  const groupedData = Object.values(
    data.filter((item) => item.GUIA === guia).reduce((acc, item) => {
      if (!acc[item.BAHIA]) {
        acc[item.BAHIA] = {
          BAHIA: item.BAHIA,
          data: [],
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.BAHIA].data.push(item);
      acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      return acc;
    }, {} as { [key: string]: { BAHIA: string; data: any[]; totalCantidadConfirmada: number } })
  );

  const handleToggleSection = (bahia: string) => {
    setExpandedSection(expandedSection === bahia ? null : bahia); // Alterna entre expandir y contraer la sección
  };

//   const handleCantidadChange = (item: any, nuevaCantidad: number) => {
//     if (nuevaCantidad < item.CANTIDAD) {
//       Alert.alert(
//         'Advertencia',
//         'La cantidad ingresada es menor a la cantidad original. ¿Desea continuar?',
//         [
//           { text: 'Cancelar', style: 'cancel' },
//           {
//             text: 'Aceptar',
//             onPress: () => updateCantidadConfirmada(item.GUIA, item.BAHIA, item.MATNR, nuevaCantidad),
//           },
//         ]
//       );
//     } else {
//       updateCantidadConfirmada(item.GUIA, item.BAHIA, item.MATNR, nuevaCantidad);
//     }
//   };

  const handleConfirmQuantity = (item: typeof data[0], newQuantity: number) => {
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
            onPress: () => updateCantidadConfirmada(item.CAMION, item.GUIA,  item.BAHIA, item.MATNR, newQuantity),
          },
        ]
      );
    } else {
      updateCantidadConfirmada(item.CAMION, item.GUIA, item.BAHIA, item.MATNR, newQuantity);
    }
  };

  return (
    <>
    <View><Text>Pruebas</Text></View>
    <SectionList
      sections={groupedData}
      keyExtractor={(item) => item.MATNR}
      renderSectionHeader={({ section }) => (
        <TouchableOpacity
          style={styles.sectionHeader}
          onPress={() => handleToggleSection(section.BAHIA)}
        >
          <Text style={styles.sectionTitle}>BAHIA: {section.BAHIA}</Text>
          <Text>Total CANTIDADCONFIRMADA: {section.totalCantidadConfirmada}</Text>
        </TouchableOpacity>
      )}
      renderItem={({ item, section }) =>
        expandedSection === section.BAHIA ? ( // Mostrar solo si la sección está expandida
          <View style={styles.itemContainer}>
            <Text>MATNR: {item.MATNR}</Text>
            <Text>MAKTX: {item.MAKTX}</Text>
            <Text>CANTIDAD: {item.CANTIDAD}</Text>
            <TextInput
              style={styles.input}
              defaultValue={item.CANTIDADCONFIRMADA.toString()} // Cambiado a como estaba antes
              keyboardType="numeric"

            //   value={String(item.CANTIDADCONFIRMADA)}
            //   onChangeText={(value) => handleCantidadChange(item, Number(value))}
              onEndEditing={(e) =>
                handleConfirmQuantity(item, parseFloat(e.nativeEvent.text))}
  
            />
          </View>
        ) : null
      }
    />
    </>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    marginTop: 5,
    width: 100,
  },
});

export default DetallesScreen;
