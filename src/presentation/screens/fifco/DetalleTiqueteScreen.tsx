import {StackScreenProps, StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform, 
  SectionList} from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {SelectList} from 'react-native-dropdown-select-list';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import axios from 'axios';
// import {AuthState, authReducer} from '../context/authReducer';
import CustomRowCamiones from '../../../components/CustomRowCamiones';

import { Button, FAB } from "react-native-paper";
import { globalStyles } from '../../../presentation/theme/global.styles';
import { TouchableOpacity } from 'react-native';
import { encode } from 'base-64';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {DetalleItem, Estados, IAuxiliar, ITiquete, InfoItem, authInitialState} from '../../../interfaces/appInterfaces';
import { MyIcon } from '../../components/ui/MyIcon';


interface Props
  extends StackScreenProps<ProductsStackParams, 'DetalleTiqueteScreen'> {}

export const DetalleTiqueteScreen = ({navigation, route}: Props) => {
  const nomUsuario = '00000769';

  const {item, dataDetalle} = route.params;
  // const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [jsonData, setJsonData] = useState<any[]>([]);
  const [encabezado, setEncabezado] = useState(item);
  useEffect(() => {
    navigation.setOptions({
      title: 'Detalle de la Guia',
    });      
  }, []);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] =
    useState(false);
  const [modalMarchamosVisible, setModalMarchamosVisible] =
    useState(false);
  const [selectedTicket, setSelectedTicket] = useState('');
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  const [totalCantidad, setTotalCantidad] = useState(0);
  const [detalle, setDetalle] = useState(dataDetalle); // Almacena los detalles con las cantidades modificadas

  const [cantidad, setCantidad] = useState(0);
  const [filteredData, setFilteredData] = useState<DetalleItem[]>([]);
  const [poolTiquetes, setPoolTiquetes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  const estados: Estados[] = [
    {value: 'Pendiente', key: 'P', color: 'yellow'},
    {value: 'Rechazado', key: 'R', color: 'red'},
    {value: 'Aprobado', key: 'A', color: 'green'},
  ];

  const Separator = () => {
    <View
      style={{
        height: 1,
        width: '100%',
        backgroundColor: '#CED0CE',
      }}
    />
  };

  const sumarizarTotal = (detalle: DetalleItem[]) => {
    const sumaTotal = detalle.reduce(
      (total, currentItem) => total + currentItem.cantidad,
      0,
    );
    return sumaTotal;
  };
  
  // Función para recalcular el total de cantidades
  const recalcularTotalCantidad = (nuevoDetalle: DetalleItem[]) => {
    const total = nuevoDetalle.reduce((acumulador, item) => {
      const cantidad = Number(item.cantidad) || 0;
      return acumulador + cantidad;
    }, 0);
    setTotalCantidad(total); // Actualiza el total de cantidades
  };
   
  // Función para manejar la actualización de la cantidad
  const handleUpdateCantidad = (guia: string, nuevaCantidad: number) => {
    // Actualizar la cantidad en el detalle
    const nuevoDetalle = detalle.map(item => 
      item.guia === guia ? {...item, cantidad: nuevaCantidad} : item
    );

    // Actualizar el estado del detalle
    setDetalle(nuevoDetalle);

    // Recalcular el total de cantidades
    recalcularTotalCantidad(nuevoDetalle);
  };

  const calcularTotal = () => {
    // Usa reduce para sumar todas las cantidades
    const total = dataDetalle.reduce((acumulador, item) => {
      // Verifica que el campo 'cantidad' esté presente y sea numérico
      const cantidad = Number(item.cantidad) || 0; 
      return acumulador + cantidad;
    }, 0);
    setTotal(total);
    return total;    
  };

  
  useEffect(() => {
    const total = calcularTotal();
    setTotalCantidad(total); // Actualiza el estado del total de cantidad
  }, [dataDetalle]);
  
  
  const showProductos = (item: DetalleItem) => {
    console.log("GUIA A MOSTRAR", item);
    if (item){
      setSelectedTicket(item.guia);
      const filtered = filterDataByGuia(item.guia);
      console.log("Datos filtrados", filtered);
      setFilteredData(filtered);
      const resultado = sumarizarTotal(filtered);
      setTotalCantidad(resultado);
      setModalVisible(true);  
    } else {
      Alert.alert("Error", "Debe seleccionar un tiquete")
    }
  };

  const validarDetalleTiquete = (nomUsuario, encabezado,dataDetalle)=> {
    let marchamar = true;
    if (marchamar === true){
      // console.log("Contenido detalle", dataDetalle);
      navigation.navigate('MarchamosScreen',{nomUsuario, encabezado, dataDetalle});
    }else{
      Alert.alert("Error","Hay lineas sin Aprobar o Rechazar");
    }
  }


  const TableDetail = () => {
    // Renderizar cada fila de la tabla
    const renderItem = ({detalle}) => (           
      <TouchableOpacity>
        {/* <View style={globalStyles.row}> */}
        {/* <View>
          <Text style={globalStyles.cellMed}>{item.codigoMaterial}</Text>
          <Text style={globalStyles.cellExGrde}>{item.descripcion}</Text>
        </View> */}
        <View>
          <MyIcon name='arrow-forward-outline' white/>          
          <TextInput            
            style={{
              ...globalStyles.cellMed,
              backgroundColor: 'green',
              fontWeight: 'bold',
              height: 10,
              textAlign: 'right',
            }}
            value={item.cantidad.toString()}
            onChange={()=> Alert.alert("Cambio")}
            selectTextOnFocus={true}
            keyboardType="numeric"
          />
        </View>
      </TouchableOpacity>
    );

    // Función para mostrar el detalle de tiquete seleccionado

    const updateCantidad = (itemId: string, newCantidad: Int32) => {
      // Actualiza la cantidad en el arreglo de datos (detalle)
      // console.log('CANTIDAD', newCantidad);
      // const updatedDataDetalle = detalle.map(item =>
      //   item.id === itemId ? {...item, cantidad: newCantidad} : item,
      // );
      const updatedDataDetalle = detalle.map(item => 
        item.guia === itemId ? { ...item, cantidad: newCantidad } : item
      );
      setDetalle(updatedDataDetalle);
      recalcularTotalCantidad(updatedDataDetalle);

    };

 // Estado para controlar las secciones expandidas o colapsadas
 const [expandedSections, setExpandedSections] = useState({});
     
  // Agrupar los datos por el campo bahia
    const secciones = dataDetalle.reduce((result, item) => {
      const { bahia } = item;
      if (!result[bahia]) {
        result[bahia] = [];
      }
      result[bahia].push(item);
      return result;
    }, {});
  
  // Convertimos el objeto de agrupación en un array con `title` y `data`
  const seccionesArray = Object.keys(secciones).map(key => ({
    title: `Bahia ${key}`,
    data: secciones[key],
  }));

  // Función para manejar la expansión o colapso de una sección
  const toggleSection = (bahia:string) => {
    setExpandedSections(prevState => ({
      ...prevState,
      [bahia]: !prevState[bahia],
    }));
  };

  return (
    <KeyboardAwareScrollView>
    <View>
      {/* <ScrollView horizontal scrollEnabled={false}> */}
        <SectionList   
          scrollEnabled={true}               
          ListHeaderComponent={() => <Text style={{ fontWeight:'bold', color:'white', fontSize:22, marginBottom:10, alignSelf:'center'}}>DETALLE</Text>}
          sections={seccionesArray}
          keyExtractor={(item, index) => item.guia + index}
          renderItem={({ item, section }) => (
            expandedSections[section.title] && (
              <CustomRowCamiones 
                item={item} 
                index={section} 
                onUpdateCantidad={handleUpdateCantidad} // Pasar la función de actualización
                />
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
      {/* </ScrollView> */}
      <Text>Total: {totalCantidad}</Text>
    </View>
    </KeyboardAwareScrollView>
  );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
    <View style={{backgroundColor:'#01a7e1', height:'100%'}}>
      <View style={{height:80}}>
        <View flexDirection="row">
          <View style={{marginLeft:10}}>
            <Text style={{fontSize: 20, color:"white", alignContent:'center'}}>
              Número de Tiquete: {encabezado.guia}
            </Text>
            <View flexDirection="row" style={{alignContent:'center'}}>
                <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                    Camion: {encabezado.cam}
                </Text>
                <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                  Viaje: {encabezado.viajes}
                </Text>
            </View>
            <View flexDirection="row" style={{alignContent:'center'}}>
              <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                Muelle: {encabezado.mj}
              </Text>
              <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                Zona: {encabezado.zona}
              </Text>
            </View>
          </View>        
        </View>
      </View>
        <TableDetail />
      <View>
        <Text
          style={{color: 'white', fontSize: 20, marginTop: 5, marginBottom: 0}}>
          Total de Cantidades: {totalCantidad}
        </Text>
        <View>
          <FAB 
            // onPress={() => setModalMarchamosVisible(true)}
            // onPress={() => navigation.navigate('MarchamosScreen',{nomUsuario})}        
            onPress={() => validarDetalleTiquete(nomUsuario, encabezado, dataDetalle)}
            label='Registrar Marchamos'
          />
        </View>
      </View>
    </View>
   </KeyboardAvoidingView>
  );
};


const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: '#002983',
    padding: 10,
    alignSelf:'center',

  },
  headerText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    width:'100%',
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
