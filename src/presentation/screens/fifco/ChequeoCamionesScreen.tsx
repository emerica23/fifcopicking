import {createStackNavigator, StackScreenProps, StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component, useCallback} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import { Button, FAB } from "react-native-paper";
import { TouchableOpacity } from 'react-native';
import { encode } from 'base-64';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {DetalleItem, Estados, IAuxiliar, ITiquete, InfoItem, authInitialState} from '../interfaces/appInterfaces'
import { globalStyles } from '../../theme/global.styles';
import CustomRowCamiones from '../../../components/CustomRowCamiones';
import { DetalleTiqueteScreen} from '../../screens/fifco/DetalleTiqueteScreen';
import { RootStackParams } from '../../StackNavigator';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { solicitaGuias } from '../../../actions/products/solicita-guia';
import { MyIcon } from '../../components/ui/MyIcon';
import { useCamionStore } from '../../store/auth/camionStore';
import { useShallow } from 'zustand/react/shallow';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';


export const ChequeoCamionesScreen = ({navigation}:{navigation:any}) => {
  const loadProducts = useCamionStore(useShallow( state => state.loadProducts));
  const camiones = useCamionStore(useShallow(state => state.camiones));


  const [modalVisible, setModalVisible] = useState(false);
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

  const [jsonData, setJsonData] = useState<any[]>([]);
  const [marchamo1,setMarchamo1] = useState('');
  const [marchamo2,setMarchamo2] = useState('');
  const [marchamo3,setMarchamo3] = useState('');
  const [marchamo4,setMarchamo4] = useState('');
  const [marchamo5,setMarchamo5] = useState('');
  const [marchamo6,setMarchamo6] = useState('');

  let nomUsuario = '';

  useEffect( () => {
    navigation.setOptions({ headerShown: false });      
  }, []);


  useFocusEffect(  
    useCallback(() => {
      // Lógica para cargar los datos
      // getPoolTiquetes();          
      const cargarDatos = async () =>{
        setLoading(true);
        nomUsuario = await StorageAdapter.getItem('userId');

        await loadProducts(nomUsuario);
        setLoading(false);
      }
    
      cargarDatos();
  
    }
    // , [loadProducts, camiones]) // El array vacío asegura que se ejecute cada vez que se vuelve a la pantalla
    , [loadProducts]) // El array vacío asegura que se ejecute cada vez que se vuelve a la pantalla
  );
  

  
  const estados: Estados[] = [
    {value: 'Pendiente', key: 'P', color: 'yellow'},
    {value: 'Rechazado', key: 'R', color: 'red'},
    {value: 'Aprobado', key: 'A', color: 'green'},
  ];

  const [dataDetalle, setDataDetalle] = useState([])

  const filterDataByGuia = (guia: string) => {    
    return dataDetalle.filter(item => item.guia === guia);
  };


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
    if (item){
      const detalle = filterDataByGuia(item.guia);
      navigation.navigate('DetalleTiqueteScreen', 
        {nomUsuario, item ,dataDetalle:detalle}
      );
      
    } else {
      Alert.alert("Error", "Debe seleccionar un tiquete")
    }
  };

  // Callback function to update the Dropdown value
  const TablaTiquetes = () => {
    const renderItem = ({item}) => (
      <View style={{height:35}}>
        <TouchableOpacity onPress={() => showRowTiquetesId(item)}>
          <View style={globalStyles.row}>
            <Text style={globalStyles.cellPeq}>{item.id}</Text>
            <Text style={{...globalStyles.cellMed }}>
              <MyIcon name='radio-button-on' color={item.color} />
            </Text>
            <Text style={globalStyles.cellPeq}>{item.cam}</Text>
            <Text style={globalStyles.cellPeq}>{item.zona}</Text>
            <Text style={globalStyles.cellPeq}>{item.mj}</Text>
            <Text style={globalStyles.cellGrde}>{item.guia}</Text>
            <Text style={globalStyles.cellPeq}>{item.viajes}</Text>
            <Text style={globalStyles.cellMed}>{item.estado}</Text>
            <Text style={globalStyles.cellMed}>{item.ot}</Text>
          </View>
        </TouchableOpacity>
      </View>
    );

    function buscarEstadoPorValor(valor: string): Estados | undefined {
      return estados.find(estado => estado.value === valor);
    }

    // Función para mostrar un mensaje con el ID de la fila seleccionada
    const showRowTiquetesId = item => {
      console.log('Encabezado Tiquete: ', item);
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
      <KeyboardAwareScrollView style={{backgroundColor:'blue', flex:1}}>
        {/* <View style={globalStyles.container}> */}
        <View>
          {loading && <ActivityIndicator size="large" color="#ffffff" />}
          <ImageBackground
            source={require('../../../assets/FifcoBackground2.png')}
            resizeMode="cover"            
            style={{flex:1}}
            >
          <ScrollView horizontal>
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
              <Text style={globalStyles.headerTextMed}>OT</Text>
            </View>
            {/* Cuerpo de la tabla */}
            <FlatList
              style={{marginTop: 30}}
              data={camiones}
              // data={poolTiquetes}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              keyboardShouldPersistTaps="handled"
            />
          </ScrollView>
          </ImageBackground>        
        </View>      
      </KeyboardAwareScrollView>
    );
  };

  const TableDetail = () => {
    // Renderizar cada fila de la tabla
    const renderItem = ({item}) => (
      <TouchableOpacity onPress={() => showRowDetailId(item)}>
        <View style={globalStyles.row}>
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
              height: 20,
              textAlign: 'right',
            }}
            value={item.cantidad.toString()}
            onChange={()=> Alert.alert("Cambio")}
            //onChangeText={text => updateCantidad(item.id, parseInt(text, 10))}
            selectTextOnFocus={true}
            keyboardType="numeric"
          />
          <Text style={globalStyles.cellMed}>{item.codigoMaterial}</Text>
          <Text style={globalStyles.cellExGrde}>{item.descripcion}</Text>
        </View>
      </TouchableOpacity>
    );

    // Función para mostrar el detalle de tiquete seleccionado
    const showRowDetailId = item => {
      try {
        setSelectedRow(item);
        setSelected({key: '1', value: item.responsable});
        setMiAuxiliar({key: '1', value: item.responsable}); // Update selected value for SelectList
      } catch (error) {
        console.log(error);
      }
    };

    const updateCantidad = (itemId: string, newCantidad: Int32) => {
      // Actualiza la cantidad en el arreglo de datos (dataDetalle)
      console.log('CANTIDAD', newCantidad);
      const updatedDataDetalle = dataDetalle.map(item =>
        item.id === itemId ? {...item, cantidad: newCantidad} : item,
      );

      // Actualiza el estado de dataDetalle con la nueva cantidad
      setDataDetalle(updatedDataDetalle);
      const total = sumarizarTotal(updatedDataDetalle);
      setTotalCantidad(total);
    };

    return (
      <KeyboardAwareScrollView>
      <View>
        <ScrollView horizontal>
          {/* Encabezado de la tabla */}
          <View style={globalStyles.header}>
            <Text style={globalStyles.headerTextMed}>Est. Act.</Text>
            <Text style={globalStyles.headerTextExGrde}>Descripción</Text>
            <Text style={{...globalStyles.headerTextGrde, height:150}}>Cod Producto</Text>
            {/* <Text style={globalStyles.headerTextExGrde}>Rechazado por</Text> */}
          </View>
          {/* Cuerpo de la tabla */}
          <FlatList
            style={{marginTop: 30}}
            data={filterDataByGuia(selectedTicket)}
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
    <KeyboardAwareScrollView>
      <ScrollView style={{height:400, backgroundColor:'blue'}}>        
          <TablaTiquetes />       
      </ScrollView>    
    <View
      style={{
        flexDirection: 'row',
        paddingHorizontal:10,
        paddingBottom:10,
        marginTop:10,
        backgroundColor:'#011b56',
      }}>
      {selectedRow && (
        <View>
          <FlatList
            data={[selectedRow]} // Puedes ajustar los datos según tu estructura de datos
            renderItem={({item}) => (
              <View flexDirection="row">
                <View>
                  <Text style={{color: 'white', fontWeight:'bold', fontSize: 20}}>
                    Tiquete #: {item.guia}
                  </Text>
                  <Text style={{color: 'white', fontWeight:'bold', fontSize: 20}}>
                    Camion: {item.cam}
                  </Text>
                </View>
                <View>
                  <Text style={{marginLeft:20, color: 'white', fontWeight:'bold', fontSize: 20}}>
                    Zona: {item.zona}
                  </Text>
                  <Text style={{marginLeft:20, color: 'white', fontWeight:'bold', fontSize: 20}}>
                    OT: {item.ot}
                  </Text>
                </View>
              </View>
            )}
            keyExtractor={item => item.id}
            keyboardShouldPersistTaps="handled"
          />
        </View>
      )}
      <View style={{
        marginTop:150,
      }}>
      <FAB
        style={globalStyles.fabD}
        onPress={()=> showProductos(selectedRow)}
        label='Chequeo'
      />
      </View>
    </View>
    </KeyboardAwareScrollView>    
  );
};
