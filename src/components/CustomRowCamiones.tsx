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


// interface Causa {
//   MANDT: string;
//   IDCAUSA: string;
//   SEMAFORO: string;
//   FECHA: string;
//   HORA: string;
//   TIPO_ERROR: string;
//   DESCRIPCION: string;
//   USUARIO: string;
// }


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

const CustomRowCamiones: React.FC<CustomRowProps> = ({ item, index, calcularTotal }) => {
  const [miEstado, setMiEstado] = useState({key:'P',value:'Pendiente', color:'yellow'}); // estadoInicial es el estado inicial para cada fila
  const [selected, setSelected] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] = useState(false);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  const [causaRechazo, setCausaRechazo] = useState();
  const [causaRechazoSelected, setCausaRechazoSelected] = useState("");
  const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [loading, setLoading] = useState(false);
  
  const estadoActual = useTiqueteStore(state => state.estadoActual);
  const estadoNuevo = useTiqueteStore(state => state.estadoNuevo);  
  const changeCantidad = useTiqueteStore(state => state.changeCantidad);
  const lineasTiquete = useTiqueteStore(state => state.lineasTiquete);
  let changeLineasTiquete = useTiqueteStore(state => state.changeLineasTiquete)

   
  const [iconColor, setIconColor] = useState('yellow');
  const [cantidad, setCantidad] = useState(item.cantidad.toString());
  const [cantidadOriginal, setCantidadOriginal] = useState(cantidad);
  const [dataDetalle, setDataDetalle] = useState([])
  const [elemento, setElemento] = useState(null)
  
  const [stock, setStock] = useState("");
  const inputRef = useRef(null);
  const [estadoTemporal, setEstadoTemporal] = useState<Estados | undefined>(undefined);
  const [seleccionCambiada, setSeleccionCambiada] = useState(false);


  useEffect(() =>{
    selectedTicket["status"]=miEstado.value;
    selectedTicket["color"]=miEstado.color;
  },[miEstado])

  const updateCantidad = async (id, newCantidad: Int32) => {
    const dato = item
    console.log('ITEM:', item);
    console.log("Cambio la cantidad por: ", cantidad);
    item.cantidadConfirmada = parseInt(cantidad);
    console.log('ITEM ACTUALIZADO:', item);
    
    console.log("ID",id);
    // changeLineasTiquete[id]["cantidad"] = newCantidad;
    if (item.status==="Pendiente"){
      if (parseInt(item.cantidad) > parseInt(cantidad)) {
        const valorOriginal = item.cantidad;
        const mensaje = "La cantidad ingresada es menor. La cantidad actual es " + item.cantidad + " y usted ingresó " + cantidad;

        try {
          await new Promise((resolve, reject) => {
            Alert.alert('Confirmación', mensaje, [
              {
                text: 'Cancelar',
                onPress: () => { 
                  // Revertir el valor del control Input
                  if (inputRef.current) {
                    inputRef.current.setNativeProps({ text: valorOriginal.toString() });
                  }
                  // También actualizar el estado si es necesario
                  setCantidad(valorOriginal);
                  item.cantidad = valorOriginal;
                  reject("Operación cancelada");
                },
                style: 'cancel',
              },
              {
                text: 'Si', 
                onPress: () => { 
                  // Actualizar el valor del control Input
                  if (inputRef.current) {
                    inputRef.current.setNativeProps({ text: cantidad.toString() });
                  }
                  // Actualizar el estado si es necesario
                  setCantidad(cantidad);
                  resolve("Cantidad actualizada");
                }
              }
            ]);      
          });
        } catch (error) {
          console.log("Error CustomRow component", error);
        }
      }
    }
  };
  
    
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <View style={styles.container} keyboardShouldPersistTaps="handled" >
        <View flexDirection='column'>
          <View flexDirection="row">
          </View>
          <View flexDirection="row" alignItems="center">
              <View flexDirection="row">
                {/* <Text style={styles.headerTextMed}>Cantidad</Text> */}
                <Icon
                  style={{...styles.cellPeq, color: iconColor }}
                  name="radio-button-on-outline"
                  size={20}
                />

                <TextInput
                  ref={inputRef}
                  style={{...globalStyles.input, width:100, textAlign:'right'}}
                  keyboardType='number-pad'
                  defaultValue={item.cantidad.toString()}
                  autoCorrect={false}
                  maxLength={8}
                  // onChangeText={setCantidad}
                  onChangeText={text => setCantidad(text)}
                  // onBlur={updateCantidad}
                  editable={item.status === 'Pendiente' ? true : false}
                  onBlur={()=> updateCantidad(item.id,cantidad)}
                  onFocus={(event)=> {event.target.select}}
                  value={cantidad}
                  label="Cantidad"
                  />
                </View>
                <View>
                  <Text style={styles.cellGrde}>Bahia: {item.bahia}</Text>
                  <Text style={styles.cellGrde}>Código: {item.codigoMaterial}</Text>
                  <Text style={styles.cellExGrde}>{item.descripcion}</Text>
                </View>
            </View>
        </View>
      <Modal
          animationType="slide"
          transparent={true}          
          visible={modalCausaRechazoVisible}
          onRequestClose={() => setModalCausaRechazoVisible(false)}
        >
          {/* <CausasRechazoModal/> */}
        </Modal>        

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
