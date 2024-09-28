import {createStackNavigator, StackScreenProps, StackScreenPropsCustomRow} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer, Component} from 'react';
import { Modal, Text, View, FlatList, Image, ImageBackground, StyleSheet, ScrollView,
  Alert, Keyboard, ActivityIndicator, TextInput } from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {SelectList} from 'react-native-dropdown-select-list';
import {Int32} from 'react-native/Libraries/Types/CodegenTypes';
import axios from 'axios';
import { Button, FAB } from "react-native-paper";
import { TouchableOpacity } from 'react-native';
import { encode } from 'base-64';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {DetalleItem, Estados, IAuxiliar, ITiquete, InfoItem, authInitialState} from '../interfaces/appInterfaces'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { USUARIO, CLAVE, RUTA } from "@env";
import { globalStyles } from '../../theme/global.styles';
import CustomRowCamiones from '../../../components/CustomRowCamiones';
import { DetalleTiqueteScreen} from '../../screens/fifco/DetalleTiqueteScreen';
import { RootStackParams } from '../../StackNavigator';
import { useNavigation } from '@react-navigation/native';
import { ChequeoCamionesNavigationProp } from '../../Navigators/NavigationRoutes';
import { solicitaGuias } from '../../../actions/products/solicita-guia';
import { MyIcon } from '../../components/ui/MyIcon';

// interface Props
  // extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}
  // extends StackScreenProps<RootStackParams,'ChequeoCamionesScreen'> {}

// export const ChequeoCamionesScreen = ({navigation}: Props) => {
export const ChequeoCamionesScreen = ({navigation}:{navigation:any}) => {
  const nomUsuario = "00000769"
  // const navigation = useNavigation<ChequeoCamionesNavigationProp>();

//   const [state, dispatch] = useReducer(authReducer, authInitialState);  
  const [jsonData, setJsonData] = useState<any[]>([]);
  const [marchamo1,setMarchamo1] = useState('');
  const [marchamo2,setMarchamo2] = useState('');
  const [marchamo3,setMarchamo3] = useState('');
  const [marchamo4,setMarchamo4] = useState('');
  const [marchamo5,setMarchamo5] = useState('');
  const [marchamo6,setMarchamo6] = useState('');


  useEffect(() => {
    navigation.setOptions({ headerShown: false });      
    getPoolTiquetes(); //REVISAR ESTA LINEA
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

  const [dataDetalle, setDataDetalle] = useState([])

  const filterDataByGuia = (guia: string) => {    
    return dataDetalle.filter(item => item.guia === guia);
  };

  function obtenerEstructura(datos: ITiquete[]){
    // Creamos un objeto para almacenar los datos maestros y detalles
    
    let detalle = [];
    let maestro = [];
    let indice = 1;
    let indiceDetalle = 1;
    let guia = '';

    datos.forEach((item: InfoItem) => {
      if (guia!=item.GUIA) {
        maestro.push(
        {
          id: indice,
          color: 'yellow',
          werks: item.WERKS,      
          lgnum: item.LGNUM,
          guia: item.GUIA,
          cam: item.CAMION,
          zona: item.ZONA,
          status: item.STATUS_GUIA,
          marchamo1: "",
          marchamo2: "",
          marchamo3: "",
          marchamo4: "",
          marchamo5: "",
          marchamo6: "",
          tpTarima: item.TIPO_TARIMA,
          mj: item.RUTA,
          // responsable: item.SNAME,
          viajes: item.VIAJE,
        });
        guia = item.GUIA;
        indice +=1;
      }
      let cantidad = 0;
      if (item.CANTIDAD<1){
        cantidad = item.CANTIDAD*100;
      }else{
        cantidad = item.CANTIDAD;
      }
      detalle.push({
        id:indiceDetalle,
        guia: item.GUIA,
        color: 'yellow',
        cantidad: cantidad,
        codigoMaterial: parseInt(item.MATNR),
        descripcion: item.MAKTX,
        status: (item.STATUS_LINEA != null ? item.STATUS_LINEA !=  null : "Pendiente"),
        bahia: item.BAHIA,
        werks: item.WERKS,
      });
      indiceDetalle += 1;

  });
  return {"maestro":maestro,"detalle":detalle};

  }

  const getPoolTiquetes = async() => {
    const result = await solicitaGuias();
    console.log(result);
  
    setLoading(true);
      try {
   
        // const usuario= await AsyncStorage.getItem('usuarioSap');   
        // const clave = await AsyncStorage.getItem('claveSap'); 
        const usuario = USUARIO;
        const clave = CLAVE;
        
        
        const url = RUTA + '/ws_ZWM_SOLICITA_GUIA_V2'
        // 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_SOLICITA_GUIA_V2'

        let data = JSON.stringify({
          ZWM_SOLICITA_GUIA_V2_NPUT: {
            Import: {
              IM_PERSNR: nomUsuario,
            },
          },
        });
  
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: url,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${encode(`${usuario}:${clave}`)}`,
          },
          data: data,
        };
  
        setLoading(true);
  
        axios.request(config)
          .then(response => {
            console.log('Encontro datos')
            const resultado = response.data['ZWM_SOLICITA_GUIA_V2_OUTPUT'];
            if (resultado["Export"]["EX_ERROR"] ==="X"){
              Alert.alert(resultado["Export"]["EX_ERROR_TXT"])
              setLoading(false);
            }else{
              if (resultado['Table_Output']['TA_INFO'] != null) {
                console.log("RESULTADO", resultado);
                const datos = resultado['Table_Output']['TA_INFO'];
    
                const estructura: {
                  ID: number;
                  ESTATUS: string;
                  CAMION: string;
                  Zona: string;
                  tipoTarima: string;
                  Mj: string;
                  Guia: string;
                  Responsable: string;
                  Viajes: string;
                  Estado: string;
                }[] = obtenerEstructura(datos);
                console.log("ESTRUCTURA", estructura['maestro']);            
                setPoolTiquetes(estructura["maestro"]);
                setDataDetalle(estructura["detalle"]);
              } else {
                console.log("ERROR CARGANDO LOS DATOS .......");
                // dispatch({
                //   type: 'addError',
                //   payload: 'Información incorrecta',
                // });
              }
            //   dispatch({
            //     type: 'loadPoolTiquetes',
            //     payload: {data: resultado['Table_Output']['TA_INFO']},
            //   });
              // await AsyncStorage.setItem('token', data.token);
              setLoading(false);
            }
          })
          .catch(error => {
            Alert.alert("No hay datos para mostrar");
            console.log('AsignacionAutomaticaScreen, Error validando el usuario: ', error);
            setLoading(false);
          });
      } catch (error) {
        setLoading(false);
        console.log("Error AsignacionAutomaticaScree" , error);
        // dispatch({
        //   type: 'addError',
        //   payload: error || 'Información incorrecta',
        // });
      }
  };

  const Separator = () => (
    <View
      style={{
        height: 1,
        width: '100%',
        backgroundColor: '#CED0CE',
      }}
    />
  );

  const TicketModal = () => (
    <View
      style={{
        flex: 1,
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#01a7e1',
      }}>
      <View flexDirection="row">
        <View style={{marginLeft:50}}>
          <Text style={{fontSize: 20, color:'white', alignSelf:'center'}}>
            Número de Tiquete: {selectedTicket}
          </Text>
        <View flexDirection="row" style={{alignContent:'center'}}>
            <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                Camion: {selectedRow?.cam}
            </Text>
            <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
              Viaje: {selectedRow?.viajes}
            </Text>
        </View>
        <View flexDirection="row" style={{alignContent:'center'}}>
            <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
              Muelle: {selectedRow?.mj}
            </Text>
            <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
              Zona: {selectedRow?.zona}
            </Text>
          </View>
        </View>        
      </View>
      <TableDetail />
      <View style={{height:100}}>
        <Text
          style={{color: 'white', fontSize: 20, marginTop: 5, marginBottom: 0}}>
          Suma Total de Cantidades: {totalCantidad}
        </Text>
        <View>
          <FAB 
            onPress={() => navigation.navigate('MarchamosScreen',{nomUsuario})}
            label='Registrar Marchamos'
          />
        </View>
        <View>
        </View>
      </View>
    </View>    
  );

  const MarchamosModal = () => (
    <View
    style={{
      flex: 1,
      marginTop: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#01a7e1',      
    }}>
        <KeyboardAwareScrollView>
        <Text style={{...globalStyles.cellExGrde, fontSize: 30}}>
          Marchamos
        </Text>
        <View flexDirection='column' style={{marginTop:15}}>
          <View flexDirection='row' >
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 1</Text>
              <TextInput
                autoCorrect={false}
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                enterKeyHint='enter'
                onChangeText={(val) => setMarchamo1(val)}
                blurOnSubmit={false}
                autoCapitalize="none"
                value={marchamo1}
              />
            </View>
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 2</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={setMarchamo2}
                blurOnSubmit={false}
                autoCapitalize="none"
                value={marchamo2}
              />
            </View>
          </View>
          <View flexDirection='row' >
            <View >
            <Text style={{fontSize:20, color:'white'}}>Marchamo 3</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo3(texto)}
                value={marchamo3}
              />
            </View>
            <View >
            <Text style={{fontSize:20, color:'white'}}>Marchamo 4</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo4(texto)}
                value={marchamo4}
              />
            </View>
          </View>
          <View flexDirection='row' >
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 5</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo5(texto)}
                value={marchamo5}
              >
              </TextInput>
            </View>
            <View >
              <Text style={{fontSize:20, color:'white'}}>Marchamo 6</Text>
              <TextInput 
                style={{...globalStyles.cellGrde, backgroundColor:'#002983', fontSize:20, borderColor:'orange', borderWidth:2, width:150, margin:10}}
                onChangeText={texto => setMarchamo6(texto)}
                value={marchamo6}
              >
              </TextInput>
            </View>
          </View>
        </View>

        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            marginLeft: 5,
            marginTop:110,
            alignSelf: 'center',
          }}>
          <FAB
            style={globalStyles.fabI}
            onPress={() => {
              console.log("MARCHAMO1: ",marchamo1);
              // if (marchamo1 != ''){
              //   setModalMarchamosVisible(false);
              //   setModalVisible(false);
              // }
              }}
          label='Procesar'
          />
          <FAB
              style={{...globalStyles.fabD, width:120}}
              onPress={() => {
                setModalMarchamosVisible(false);
                }}
              label='Regresar'
            />
        </View>
      </KeyboardAwareScrollView>
      </View>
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
    if (item){
      const detalle = filterDataByGuia(item.guia);
      navigation.navigate('DetalleTiqueteScreen', 
        {nomUsuario, item ,dataDetalle:detalle}
      );
      
    } else {
      Alert.alert("Error", "Debe seleccionar un tiquete")
    }
  };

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
            <Text style={{...globalStyles.cellMed }}>
              <MyIcon name='radio-button-on' color={item.color} />
            </Text>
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
      <KeyboardAwareScrollView style={{backgroundColor:'blue', flex:1}}>
        {/* <View style={globalStyles.container}> */}
        <View>
          {loading && <ActivityIndicator size="large" color="#ffffff" />}
          <ImageBackground
            source={require('../../../assets/FifcoBackground2.png')}
            resizeMode='cover'            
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
        backgroundColor:'#011b56'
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
                </View>
              </View>
            )}
            keyExtractor={item => item.id}
            keyboardShouldPersistTaps="handled"
          />
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}>
            <TicketModal />
          </Modal>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalMarchamosVisible}
            onRequestClose={() => setModalMarchamosVisible(false)}>
            <MarchamosModal />
          </Modal>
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
