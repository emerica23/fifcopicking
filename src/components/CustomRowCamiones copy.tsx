import axios from 'axios';
import React, { useEffect, useReducer, useState, useRef } from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, FlatList, ScrollView, ActivityIndicator, Alert, KeyboardAvoidingView } from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list'
import { AuthState, authReducer } from '../context/authReducer';
import { useTiqueteStore } from '../store/tiquete-store';
import { Card } from './Card';
// import { globalStyles } from '../config/theme/theme';
import { globalStyles } from '../presentation/theme/global.styles';
import Icon from 'react-native-vector-icons/Ionicons';
import { encode } from 'base-64';
import Config from "react-native-config";
import { validatePathConfig } from '@react-navigation/native';
import InputWithIcon from '../components/InputWithIcon';
import { FAB, Button, PaperProvider, TextInput } from "react-native-paper";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Causa } from '../interfaces/appInterfaces';
import { MyIcon } from '../presentation/components/ui/MyIcon';


interface Estados {
    key: string
    value: string
    color: string
  }

interface DetalleItem {
id: string;
guia: string;
color: string;
cantidad: number;
descripcion: string;
status: string;
bahia:string;
cantidadConfirmada:number;
}


const authInitialState: AuthState = {
    status: 'checking',
    token: null,
    estado: null,
    user: null,
    errorMessage: '',
    onLine: 'offline',
  };

  const colors = {
    Pendiente: 'yellow',
    Aprobado: 'green',
    Rechazado:'red'
  };

  interface CustomRowProps {
    item: {
      // color: miEstado && colors[miEstado] ? colors[miEstado] : 'yellow',
      color: colors[miEstado];
      estadoInicial: 'Pendiente';
      cantidad: number
      cantidadConfirmada: number;
    };
    index: number;
  }

  const CustomRowCamiones: React.FC<CustomRowProps> = ({ item, index, handleUpdateCantidad }) => {
    const [miEstado, setMiEstado] = useState({ key: 'P', value: 'Pendiente', color: 'yellow' });
    const [cantidad, setCantidad] = useState(item.cantidadConfirmada?.toString() || item.cantidad.toString());
    const inputRef = useRef(null);

  
    // Actualiza el valor de cantidadConfirmada en el item
    const updateCantidad = async (newCantidad: string) => {
      let detalleCamion = await AsyncStorage.getItem('detalleCamion');
      console.log("DETALLE DEL CAMION RECIBIDO", detalleCamion);
      const parsedCantidad = parseInt(newCantidad, 10);
  
      if (!isNaN(parsedCantidad)) {
        console.log("Cambio la cantidad por:", parsedCantidad);
        item.cantidadConfirmada = parsedCantidad;
        setCantidad(parsedCantidad.toString());
        
        // Lógica adicional para manejar casos como la confirmación de cantidad menor
        if (item.status === "Pendiente" && parsedCantidad < item.cantidad) {
          Alert.alert(
            'Confirmación',
            `La cantidad ingresada es menor. La cantidad actual es ${item.cantidad} y usted ingresó ${parsedCantidad}`,
            [
              { text: 'Cancelar', onPress: () => setCantidad(item.cantidad.toString()), style: 'cancel' },
              { text: 'Aceptar', onPress: () => setCantidad(newCantidad) }
            ]
          );
        }
      }
    };
  
    return (
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.container} keyboardShouldPersistTaps="handled">
            <View flexDirection="column" style={{alignItems:'center'}}>
          <View flexDirection="row" alignItems="center" style={{flex:1}}>
              <MyIcon name='radio-button-on' color={item.color} />
              <TextInput
                ref={inputRef}
                style={{ ...globalStyles.input, width: 100, textAlign: 'right' }}
                keyboardType="number-pad"
                defaultValue={item.cantidad.toString()} // Mostrar valor inicial
                value={cantidad} // Controla el valor mostrado
                onChangeText={setCantidad} // Actualiza el estado local del valor mientras escribes
                onBlur={() => updateCantidad(cantidad)} // Al perder el foco, actualiza `cantidadConfirmada`
                editable={item.status === 'Pendiente'} // Solo editable si el estado es Pendiente
              />
          {/* </View> */}
            <View> 
              <Text style={styles.cellGrde}>Bahía: {item.bahia}</Text>
              <Text style={styles.cellGrde}>Código: {item.codigoMaterial}</Text>
              <Text style={styles.cellExGrde}>{item.descripcion}</Text>
            </View>
          </View>
        </View>
        </View>
      </KeyboardAvoidingView>
    );
  };
  
const styles = StyleSheet.create({
    container2: {
      flex: 1,
      margin: 10,
    },
    container: { flex: 1, padding: 5, paddingTop: 5, backgroundColor: '#011b56' },
    header: {
      // flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: 'white',
      paddingBottom: 10,
      marginBottom: 10,
      // width:1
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
    cellCantidad: {
        marginRight: 20,
        marginLeft:5,
        width:75,
        color:'white',
        backgroundColor:'grey',
        textAlign:'center'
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
    modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    },  
    input: {
      fontFamily: 'Inter-Regular',
      height: 20,
      width: 100,
      marginLeft: 5,
      color: 'white',
    },
  
  });

export default CustomRowCamiones;
