import React, { useState } from 'react';
import { View, Text, SectionList, TouchableOpacity, StyleSheet } from 'react-native';
import { datos } from './datos'; // Importamos los datos

const AgrupadoPorBahia = () => {
  // Estado para controlar las secciones expandidas o colapsadas
  const [expandedSections, setExpandedSections] = useState({});

  // Agrupar los datos por el campo BAHIA
  const secciones = datos.reduce((result, item) => {
    const { BAHIA } = item;
    if (!result[BAHIA]) {
      result[BAHIA] = [];
    }
    result[BAHIA].push(item);
    return result;
  }, {});

  // Convertimos el objeto de agrupación en un array con `title` y `data`
  const seccionesArray = Object.keys(secciones).map(key => ({
    title: `Bahia ${key}`,
    data: secciones[key],
  }));

  // Función para manejar la expansión o colapso de una sección
  const toggleSection = (bahia) => {
    setExpandedSections(prevState => ({
      ...prevState,
      [bahia]: !prevState[bahia],
    }));
  };

  return (
    <SectionList
      sections={seccionesArray}
      keyExtractor={(item, index) => item.GUIA + index}
      renderItem={({ item, section }) => (
        expandedSections[section.title] && (
          <View style={styles.itemContainer}>
            <Text style={styles.itemText}>Camion: {item.CAMION}</Text>
            <Text style={styles.itemText}>Cantidad: {item.CANTIDAD}</Text>
            <Text style={styles.itemText}>Producto: {item.MAKTX}</Text>
          </View>
        )
      )}
      renderSectionHeader={({ section }) => (
        <TouchableOpacity onPress={() => toggleSection(section.title)}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerText}>{section.title}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#ddd',
    padding: 10,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  itemContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f9f9f9',
  },
  itemText: {
    fontSize: 16,
  },
});

export default AgrupadoPorBahia;
