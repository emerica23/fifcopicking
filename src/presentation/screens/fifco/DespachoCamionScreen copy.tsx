import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { CheckBox } from '@ui-kitten/components';

import { useSectionStore } from './useSectionStore';

// Simulación de carga de datos desde el archivo JSON
const jsonData = require('./data.json');  // Asegúrate de que la ruta sea correcta

const DespachoCamionScreen: React.FC = () => {
    const { sections, toggleCheckbox, updateCantidad, loadSections } = useSectionStore();
    const [expandedSection, setExpandedSection] = useState<string | null>(null);
  
    useEffect(() => {
      // Cargar los datos del archivo JSON al iniciar el componente
      loadSections(jsonData.ZWM_SOLICITA_TARIMAS_V2_OUTPUT.Table_Output.TA_INFO);
    }, [loadSections]);
  
    const handleToggleSection = (sectionBahia: string) => {
      setExpandedSection((prevSection) => (prevSection === sectionBahia ? null : sectionBahia));
    };
  
    return (
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.id + index}
        renderItem={({ item, index, section }) =>
          expandedSection === section.BAHIA ? (
            <View style={styles.itemContainer}>
                <View style={{flexDirection:'row', padding:3, flex:1}}>
                    <Text style={{...styles.itemText, paddingRight:30}}>Bahía: {section.BAHIA}</Text>
                    <Text style={{...styles.itemText, paddingRight:30}}>Codigo: {item.codigo}</Text>
                </View>
                <View>
                <Text style={styles.itemText}>Descripción: {item.descripcion}</Text>
                </View>
                <View style={{flexDirection:'row', padding:3, flex:1, alignSelf:'center'}}>
                    <TextInput
                        style={{...styles.input, paddingRight:5, marginRight:50}}
                        keyboardType="numeric"
                        value={String(item.cantidad)}
                        editable={!item.checked}  // Deshabilitar cuando el checkbox esté marcado
                        onChangeText={(text) =>
                        updateCantidad(section.BAHIA, item.id, parseInt(text, 10) || 0)
                        }
                    />
                    <CheckBox
                        checked={item.checked}
                        disabled={item.checked}
                        onChange={() => toggleCheckbox(section.BAHIA, item.id)}
                    />

                </View>
            </View>
          ) : null
        }
        renderSectionHeader={({ section }) => (
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => handleToggleSection(section.BAHIA)}
          >
            <Text style={styles.sectionTitle}>
              {`Bahía ${section.BAHIA} - Total Cantidad: ${section.totalCantidad}`}
            </Text>
          </TouchableOpacity>
        )}
      />
    );
  };
  
  export default DespachoCamionScreen;
  
  const styles = StyleSheet.create({
    sectionHeader: {
      padding: 10,
      backgroundColor: '#f2f2f2',
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    itemContainer: {
      padding: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
    },
    itemText: {
      fontSize: 16,
      color:'black'
    },
    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      padding: 5,
      marginVertical: 5,
      textAlign:'right',
      fontSize:18,
      width: 80,
    },
  });