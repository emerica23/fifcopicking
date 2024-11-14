import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MyIcon } from '../../components/ui/MyIcon';
import { CheckBox } from '@ui-kitten/components';

type RootStackParamList = {
  CamionesDetalles: { guia: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'CamionesDetalles'>;

const CamionesDetallesScreen: React.FC<Props> = ({ route }) => {
  const { guia, camion } = route.params;
  const { data, updateCantidadConfirmada, toggleItemSelected } = useStore();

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

  const onCheckedChange = (item: typeof data[0]) => {
    console.log(item.MAKTX, item.isSelected)
    if (item.isSelected !== false) return; // Solo activar si el estado es Pendiente
    Alert.alert(
      'Confirmación',
      `Confirmar chequeo del producto \n Codigo: ${parseInt(item.MATNR)} \n Descripcion: ${item.MAKTX} \n Cantidad: ${item.CANTIDADCONFIRMADA}`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Aceptar',
          onPress: () => {
            // setAplicado(true);
            toggleItemSelected(item.CAMION, item.GUIA, item.BAHIA, item.MATNR);
          },
        },
      ]
    );
  };  
  return (
    <>
    <View style={{flexDirection:'row', padding:10, alignSelf:'center', backgroundColor:'blue', color:'white'}}>
      <Text style={{...styles.sectionTitle, marginRight:30}}>CAMION: {camion}</Text>
      <Text style={styles.sectionTitle}>GUIA: {guia}</Text>
    </View>
    <SectionList
      sections={groupedData}
      keyExtractor={(item) => item.MATNR}
      renderSectionHeader={({ section }) => {
        const uncheckedCount = section.data.filter((item) => !item.isSelected).length;
        return(
          <View>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => handleToggleSection(section.BAHIA)}
            >
              <Text style={styles.sectionTitle}>BAHIA: {section.BAHIA}</Text>
              <Text style={styles.sectionTitle}>Total CANTIDADCONFIRMADA: {section.totalCantidadConfirmada}</Text>
              <Text style={{ fontSize: 16, color: uncheckedCount===0 ? 'green' :'red'}}>PRODUCTOS SIN CHEQUEAR: {uncheckedCount}
              </Text>              
            </TouchableOpacity>
          </View>          
        )
      }}
      renderItem={({ item, section }) =>
        expandedSection === section.BAHIA ? ( // Mostrar solo si la sección está expandida
          <View style={styles.itemContainer}>
            <View style={{flexDirection:'row', flex:1, justifyContent:'space-around'}}>
              <Text style={{fontWeight:'bold', color:'white'}}>Estado: </Text><MyIcon name={item.isSelected ? 'checkmark-square-outline' : 'alert-triangle-outline'} color={item.isSelected ? 'green' : 'yellow'} />
              <Text style={{fontWeight:'bold', color:'white', fontSize:16}}>Codigo: {parseInt(item.MATNR)}</Text>
            </View>
            <View>
              <Text style={{fontWeight:'bold', color:'white', fontSize:16}}>DESCRIPCION: {item.MAKTX}</Text>
              <Text style={{fontWeight:'bold', color:'white', fontSize:14}}>CANTIDAD ORIGINAL: {item.CANTIDAD}</Text>
            </View>
            <View style={{flexDirection:'row', flex:1, justifyContent:'space-around'}}>
              <TextInput
                style={styles.input}
                defaultValue={item.CANTIDADCONFIRMADA.toString()} // Cambiado a como estaba antes
                keyboardType="numeric"
                editable={!item.isSelected}
              //   value={String(item.CANTIDADCONFIRMADA)}
              //   onChangeText={(value) => handleCantidadChange(item, Number(value))}
                onEndEditing={(e) =>
                  handleConfirmQuantity(item, parseFloat(e.nativeEvent.text))}
              />
              <CheckBox
                  checked={item.isSelected}
                  // disabled={item.isSelected}
                  onChange={()=> onCheckedChange(item)}
                  // style={styles.checkbox}
                  />
            </View>            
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
    backgroundColor: 'blue',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    color:'white',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color:'white',
  },
  itemContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    color:'white',
    backgroundColor:'blue',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 5,
    marginTop: 5,
    width: 100,
    color:'white',
    fontSize:18,
    textAlign:'right',
  },
});

export default CamionesDetallesScreen;
