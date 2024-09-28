import {StackScreenProps, StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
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
import { USUARIO, CLAVE, RUTA } from "@env";


interface Props
  extends StackScreenProps<ProductsStackParams, 'DetalleTiqueteScreen'> {}

export const DetalleTiqueteScreen = ({navigation, route}: Props) => {
  const nomUsuario ='00000769';
  const {item, dataDetalle} = route.params;
  // const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [jsonData, setJsonData] = useState<any[]>([]);
  const ambiente = "";
  const [encabezado, setEncabezado] = useState(item);
  useEffect(() => {
    navigation.setOptions({
      title: 'Detalle de la Guia',
    });      
    console.log('Detalle', dataDetalle);
  }, []);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalCausaRechazoVisible, setModalCausaRechazoVisible] =
    useState(false);
  const [modalMarchamosVisible, setModalMarchamosVisible] =
    useState(false);
  const [selectedTicket, setSelectedTicket] = useState('');
  const [selectedRow, setSelectedRow] = useState<DetalleItem>();
  const [totalCantidad, setTotalCantidad] = useState(0);
  const [miEstado, setMiEstado] = useState<Estados>();
  const [miAuxiliar, setMiAuxiliar] = useState<IAuxiliar>();
  const [selected, setSelected] = useState('');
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

  const Separator = () => (
    <View
      style={{
        height: 1,
        width: '100%',
        backgroundColor: '#CED0CE',
      }}
    />
  );

  const sumarizarTotal = (detalle: DetalleItem[]) => {
    const sumaTotal = detalle.reduce(
      (total, currentItem) => total + currentItem.cantidad,
      0,
    );
    return sumaTotal;
  };
  const calcularTotal = (cantidades) => {
    const nuevoTotal = cantidades.reduce((acumulador, cantidad) => acumulador + parseInt(cantidad), 0);
    setTotal(nuevoTotal);
  };

  const showProductos = (item: DetalleItem) => {
    console.log("GUIA A MOSTRAR", item);
    if (item){
      setSelectedTicket(item.guia);
      const filtered = filterDataByGuia(item.guia);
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
    if (marchamar===true){
      navigation.navigate('MarchamosScreen',{nomUsuario, encabezado, dataDetalle})
    }else{
      Alert.alert("Error","Hay lineas sin Aprobar o Rechazar");
    }
  }              

  const cambiarTiquete = () => {
    console.log(selected);
    if (selected === 'Rechazado') {
      console.log('FUE RECHAZADO');
      // showCausaRechazo();
    } else if (selected === 'Aprobado') {
      console.log('FUE APROBADO');
    } else {
      console.log('PENDIENTE');
    }
  };

  // Callback function to update the Dropdown value
  const TablaTiquetes = () => {
    const renderItem = ({item}) => (
      <View style={{height:35}}>
        <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
          <View style={globalStyles.row}>
            <Text style={globalStyles.cellPeq}>{item.id}</Text>
            <Icon
              style={{...globalStyles.cellPeq, color: item.color}}
              name="radio-button-on-outline"
              size={20}
            />
            <Text style={globalStyles.cellPeq}>{item.cam}</Text>
            <Text style={globalStyles.cellPeq}>{item.zona}</Text>
            <Text style={globalStyles.cellPeq}>{item.mj}</Text>
            <Text style={globalStyles.cellGrde}>{item.guia}</Text>
            <Text style={globalStyles.cellPeq}>{item.viajes}</Text>
            <Text style={globalStyles.cellMed}>{item.estado}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );

    function buscarEstadoPorValor(valor: string): Estados | undefined {
      return estados.find(estado => estado.value === valor);
    }

    // Función para mostrar un mensaje con el ID de la fila seleccionada
    const showRowTiquetesId = item => {
      console.log('Item: ', item);
      setSelectedRow(item);
      setSelectedTicket(item.guia);
      setSelected({key: item.id, value: item.responsable});
      setMiAuxiliar({key: item.id, value: item.responsable}); // Update selected value for SelectList
      const estadoEncontrado = buscarEstadoPorValor(item.estado);
      console.log('Estado encontrado: ', estadoEncontrado);
      // setMiEstado({key:item.id, value: item.estado})
      setMiEstado(estadoEncontrado);
    };

    return (
      <KeyboardAvoidingView>
        {/* <View style={globalStyles.container}> */}
        <View>
          {loading && <ActivityIndicator size="large" color="#ffffff" />}

          {/* <View><WhiteLogo/></View> */}
          <ImageBackground
            source={require('../../../assets/FifcoBackground2.png')}
            resizeMode='cover'            
            style={{flex:1}}
            >
          <View>
            {/* Encabezado de la tabla */}
            <View style={globalStyles.header}>
              <Text style={globalStyles.headerTextPeq}>ID</Text>
              <Text style={globalStyles.headerTextMed}>ESTADO</Text>
              <Text style={globalStyles.headerTextPeq}>CAM</Text>
              <Text style={globalStyles.headerTextPeq}>ZONA</Text>
              <Text style={globalStyles.headerTextPeq}>MJ</Text>
              <Text style={globalStyles.headerTextGrde}>GUIA</Text>
              <Text style={globalStyles.headerTextPeq}>VIAJES</Text>
              <Text style={globalStyles.headerTextMed}>ESTADO</Text>
            </View>
            {/* Cuerpo de la tabla */}
            <FlatList
              style={{marginTop: 30}}
              // data={data}
              data={poolTiquetes}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              keyboardShouldPersistTaps="handled"
            />
          </View>
          </ImageBackground>        
        </View>      
      </KeyboardAvoidingView>
    );
  };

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
          <Icon
            style={{...globalStyles.cellPeq, color: item.color}}
            name="radio-button-on-outline"
            size={20}
          />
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
            //onChangeText={text => updateCantidad(item.id, parseInt(text, 10))}
            selectTextOnFocus={true}
            keyboardType="numeric"
          />
        </View>
      </TouchableOpacity>
    );

    // Función para mostrar el detalle de tiquete seleccionado

    const updateCantidad = (itemId: string, newCantidad: Int32) => {
      // Actualiza la cantidad en el arreglo de datos (detalle)
      console.log('CANTIDAD', newCantidad);
      const updatedDataDetalle = detalle.map(item =>
        item.id === itemId ? {...item, cantidad: newCantidad} : item,
      );
    };

    return (
      <KeyboardAwareScrollView>
      <View>
        <ScrollView horizontal>
          <FlatList
            style={{marginTop: 30}}
            data={dataDetalle}
            renderItem={({item, index}) => (
              <CustomRowCamiones item={item} index={index} calcularTotal={calcularTotal}/>
            )}
            keyExtractor={(item, index) => index.toString()} // Utiliza un identificador único para cada fila
            keyboardShouldPersistTaps="handled"
          />
        </ScrollView>
        <Text>Total: {total}</Text>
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
      <View style={{height:120}}>
        <View flexDirection="row">
          <View style={{marginLeft:10}}>
            <Text style={{fontSize: 20, color:"white", alignSelf:'center'}}>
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
        <Text style={{fontSize:20, color:'black', fontWeight:'bold'}}>DETALLE TIQUETE</Text>
        <View flexDirection="row">
          <Text style={globalStyles.headerTextMed}>Est. Act.</Text>
          <Text style={globalStyles.headerTextMed}>Bahia</Text>
          <Text style={globalStyles.headerTextExGrde}>Descripción</Text>
          <Text style={{...globalStyles.headerTextGrde, height:150}}>Cod Producto</Text>
        </View>
      </View>
        <TableDetail />
        {/* <View style={{height:150}}> */}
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
