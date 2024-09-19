import React, {useContext, useEffect, useState, Component} from 'react';
import {Modal, Text, TextInput, View, FlatList, Image, StyleSheet, ScrollView, TouchableOpacity, Alert} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const [modalVisible, setModalVisible] = useState(false);
const [selectedTicket, setSelectedTicket] = useState(null);
const [selectedRow, setSelectedRow] = useState(null);
const [totalCantidad, setTotalCantidad] = useState(0);
const [miEstado, setMiEstado] = useState<Estados>(null);
const [miAuxiliar, setMiAuxiliar] = useState<IAuxiliar>(null);
const [dropdownValue, setDropdownValue] = useState(null);
const [forceRerender, setForceRerender] = useState(false);
const [selected, setSelected] = React.useState("");
const [cantidad, setCantidad] = useState(0);

// Función para renderizar elementos de la tabla de tiquetes
export const renderItemTiquetes = ({ item}) => (
    // export const renderItemTiquetes = ({ item, showRowTiquetesId }) => (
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

// Función para manejar la selección de una fila en la tabla de tiquetes
export const showRowTiquetesId = (item) => {
  setSelectedRow(item);
  setSelected({key:'1', value:item.responsable });
  setMiAuxiliar({key: '1', value: item.responsable }); // Update selected value for SelectList
  setMiEstado({key:'1', value: item.estado});
};

const updateCantidad = (itemId, newCantidad) => {
    // Actualiza la cantidad en el estado local
    setCantidad(newCantidad);

    // Actualiza la cantidad en el arreglo de datos (dataDetalle)
    // const updatedDataDetalle = dataDetalle.map((item) =>
    //   item.id === itemId ? { ...item, cantidad: newCantidad } : item
    // );
}

// Función para renderizar elementos de la tabla de detalle
export const renderItemDetalle = ({ item, showRowDetailId }) => (
    <TouchableOpacity onPress={() => showRowDetailId(item)}>
        <View style={styles.row}>
          <Icon style={{...styles.cellPeq, color:item.color}} name="radio-button-on-outline" size={20} />
          <TextInput
            style={{ ...styles.cellMed, backgroundColor: 'grey', fontWeight: 'bold', height: 35, textAlign: 'right' }}
            value={item.cantidad.toString()}
            onChangeText={(text) => updateCantidad(item.id, parseInt(text, 10))}
          />          
          <Text style={styles.cellExGrde}>{item.descripcion}</Text>
        </View>
    </TouchableOpacity>
  );
  
// Función para manejar la selección de una fila en la tabla de detalle
export const showRowDetailId = (item) => {
    try{
      setSelectedRow(item);
      setSelected({key:'1', value:item.responsable });
      setMiAuxiliar({key: '1', value: item.responsable }); // Update selected value for SelectList
    }catch (error){
      console.log(error);
    }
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
        }
});