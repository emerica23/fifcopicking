import React, {useContext, useEffect, useState, Component} from 'react';
// import React from 'react';
import {StackScreenProps} from '@react-navigation/stack';
import {ProductsStackParams} from '../navigator/ProductsNavigator';

import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import {Modal, Text, View, FlatList, Image, StyleSheet, ScrollView, TouchableOpacity, Alert} from 'react-native';

interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

interface Estados {
key: string;
value: string;
}

interface IAuxiliar {
label: string;
value: string;
}


export const Tiquetes = ({item}: Props) => {
    const [selectedRow, setSelectedRow] = useState(null);
    const [selected, setSelected] = React.useState("");
    const [miAuxiliar, setMiAuxiliar] = useState<IAuxiliar>(null);
    const [miEstado, setMiEstado] = useState<Estados>(null);

    
    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
        <View style={styles.row}>
          <Icon style={{...styles.cellPeq, color:item.color}} name="radio-button-on-outline" size={20} />
          <Text style={styles.cellPeq}>{item.cam}</Text>
          <Text style={styles.cellPeq}>{item.zona}</Text>
          <Text style={styles.cellMed}>{item.tpTarima}</Text>
          <Text style={styles.cellPeq}>{item.mj}</Text>
          <Text style={styles.cellGrde}>{item.guia}</Text>
          <Text style={styles.cellExGrde}>{item.responsable}</Text>
          <Text style={styles.cellPeq}>{item.viajes}</Text>
          <Text style={styles.cellMed}>{item.estado}</Text>
        </View>
      </TouchableOpacity>      
      );
    
      // Función para mostrar un mensaje con el ID de la fila seleccionada
      const showRowTiquetesId = (item) => {
        setSelectedRow(item);
        setSelected({key:'1', value:item.responsable });
        setMiAuxiliar({key: '1', value: item.responsable }); // Update selected value for SelectList
        setMiEstado({key:'1', value: item.estado})
  
      };    
  
      return (
        <View style={styles.container}>
          <ScrollView horizontal>  
          {/* Encabezado de la tabla */}
          <View style={styles.header}>
            <Text style={styles.headerTextPeq}>Est</Text>
            <Text style={styles.headerTextPeq}>CAM</Text>
            <Text style={styles.headerTextPeq}>ZONA</Text>
            <Text style={styles.headerTextMed}>TpTarima</Text>
            <Text style={styles.headerTextPeq}>MJ</Text>
            <Text style={styles.headerTextGrde}>GUIA</Text>
            <Text style={styles.headerTextExGrde}>Responsable</Text>
            <Text style={styles.headerTextPeq}>VIAJES</Text>
            <Text style={styles.headerTextMed}>ESTADO</Text>
          </View>
          {/* Cuerpo de la tabla */}
          <FlatList
            style={{marginTop: 30}}
            data={data}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
          </ScrollView>
        </View>
      );  
};

const styles = StyleSheet.create({
    container2: {
      flex: 1,
      margin: 10,
    },
    container: { flex: 1, padding: 16, paddingTop: 30, backgroundColor: '#011b56' },
    header: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
      paddingBottom: 10,
      marginBottom: 10,
      width:1
    },
    headerTextPeq: {
      fontWeight: 'bold',
      marginRight: 20,
      width:50,
      color:'white'
    },
    headerTextMed: {
      fontWeight: 'bold',
      marginRight: 20,
      width:75,
      color:'white'
    },
    headerTextGrde: {
      fontWeight: 'bold',
      marginRight: 20,
      width:100,
      color:'white'
    },
    headerTextExGrde: {
      fontWeight: 'bold',
      marginRight: 20,
      width:150,
      color:'white'
    },
    row: {
      flexDirection: 'row',
      marginBottom: 5,
    },
    cellPeq: {
      marginRight: 20,
      width:50,
      color:'white'
    },
    cellMed: {
      marginRight: 20,
      width:75,
      color:'white'
    },
    cellGrde: {
      marginRight: 20,
      width:100,
      color:'white'
    },
    cellExGrde: {
      marginRight: 20,
      width:200,
      color:'white'
    },
    botonTiquete: {
      flexDirection: 'row',
      borderWidth: 2,
      borderColor: 'silver',
      backgroundColor: '#01a7e1',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 100,
      textAlign: 'center',
      alignItems: 'center',
      color:'white',
      width:200
      },
    botonCerrar: {
      flexDirection: 'row',
      borderWidth: 2,
      borderColor: 'silver',
      backgroundColor: '#01a7e1',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 100,
      textAlign: 'center',
      alignItems: 'center',
      color:'white',
      width:120,
      marginTop:10
      },
  
  });