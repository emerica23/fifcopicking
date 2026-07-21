import {StackScreenProps} from '@react-navigation/stack';
import React, {useEffect, useState} from 'react';
import { Text, View, StyleSheet, Alert, KeyboardAvoidingView, Platform, SectionList,
  Pressable} from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import CustomRowCamiones from '../../../components/CustomRowCamiones';

import { globalStyles } from '../../../presentation/theme/global.styles';
import { TouchableOpacity } from 'react-native';
import {DetalleItem, Estados} from '../../../interfaces/appInterfaces';
import { MyIcon } from '../../components/ui/MyIcon';
import { useCamionStore } from '../../store/auth/camionStore';
import { useShallow } from 'zustand/react/shallow';


interface Props
  extends StackScreenProps<ProductsStackParams, 'DetalleTiqueteScreen'> {}

export const DetalleTiqueteScreen = ({navigation, route}: Props) => {
  const nomUsuario = route.params.nomUsuario;
  const {item} = route.params;
  const getTotalUnidades = useCamionStore(state => state.getTotalUnidades);

  const { getDetallesPorGuia } = useCamionStore();
  const dataDetalle = getDetallesPorGuia(item.guia);

  // Estado para almacenar la sección expandida  

  const actualizarCantidad = useCamionStore(useShallow (state => state.actualizarCantidad));
  const totalCantidades = useCamionStore(useShallow (state => state.getTotalUnidades));
  let productos = useCamionStore(useShallow (state => state.products));

  const [jsonData, setJsonData] = useState<any[]>([]);
  const [encabezado, setEncabezado] = useState(item);

    // Estado para almacenar detalles de las líneas
    const [lineas, setLineas] = useState([
      {
        id: '1',
        guia: 'Guia1',
        color: 'yellow',
        cantidad: 5,
        descripcion: 'Descripción 1',
        status: 'Pendiente',
        bahia: 'Bahía 1',
        cantidadConfirmada: 0,
      },
    ]);

  useEffect(() => {
    navigation.setOptions({
      title: 'Detalle del Tiquetes',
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
  const [selectedItems, setSelectedItems] = useState({});
  const estados: Estados[] = [
    {value: 'Pendiente', key: 'P', color: 'yellow'},
    {value: 'Rechazado', key: 'R', color: 'red'},
    {value: 'Aprobado', key: 'A', color: 'green'},
  ];

  const sumarizarTotal = (detalle: DetalleItem[]) => {
    const sumaTotal = detalle.reduce(
      (miTotal, currentItem) => miTotal + currentItem.cantidad,
      0,
    );
    return sumaTotal;
  };
    
  // Función para manejar la actualización de la cantidad
  const handleUpdateCantidad = (guia: string, nuevaCantidad: number) => {
    setLineas(prevLineas =>
      prevLineas.map(linea =>
        linea.guia === guia ? { ...linea, cantidadConfirmada: nuevaCantidad } : linea
      )
    );
    actualizarCantidad(item,nuevaCantidad);
    // Actualizar la cantidad en el detalle
    // const nuevoDetalle = detalle.map(item => 
    //   item.guia === guia ? {...item, cantidad: nuevaCantidad} : item
    // );

    // Actualizar el estado del detalle
    // setDetalle(nuevoDetalle);

  };

  // Manejar la actualización del estado de chequeo
  const handleUpdateChequeo = (guia:string) => {
    setLineas(prevLineas =>
      prevLineas.map(linea =>
        linea.guia === guia ? { ...linea, status: !linea.status } : linea
      )
    );
  };
  
  const validarDetalleTiquete = (nomUsuario, encabezado, dataDetalle) => {
    const lineasPendientes = dataDetalle.some(item => item.status === 'Pendiente');
    if (lineasPendientes) {
      Alert.alert("Error", "Hay líneas sin Aprobar");
    } else {
      navigation.navigate('MarchamosScreen', { nomUsuario, encabezado, dataDetalle });
    }
  };

  const TableDetail = () => {
    // Estado para controlar qué sección está expandida. Solo puede haber una expandida a la vez.
    const [expandedSection, setExpandedSection] = useState<string | null>(null);
  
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
    const { seccionesArray, totalCantidadConfirmada, totalPendiente } = Object.keys(secciones).reduce(
        (acc, key) => {      
      const data = secciones[key];
      
      const totalSeccion = data.reduce((sum,item)=> sum+(item.cantidadConfirmada || 0), 0);      
      
      // Filtrar y contar los ítems con `status` = 'Pendiente'      
      const pendientesSeccion = data.filter(item => item.status === 'Aprobado').length;

      // Acumular el total general de `cantidadConfirmada`
      acc.totalCantidadConfirmada += totalSeccion;

      // Acumular el total general de `status` = 'Pendiente'      
      acc.totalPendientes += pendientesSeccion;

      // const titulo = `Bahia: ${parseInt(key)} | Zona: ${item.zona} | Total Lineas: ${secciones[key].length} | TotalUnds: ${totalSeccion} | Lineas por procesar: ${secciones[key].length-pendientesSeccion} `,
      const titulo = `Bahia: ${parseInt(key)} | Zona: ${item.zona} | Total Lineas: ${secciones[key].length} | TotalUnds: ${totalSeccion} | Lineas por procesar: ${secciones[key].length-pendientesSeccion} `;

      acc.seccionesArray.push({
      title: titulo,
      data: data,
      isExpanded: false,
    });
    return acc;
    },
    { seccionesArray:[], calcularTotalCantidadConfirmada:0}
  );
    
    const calcularTotalCantidadConfirmada = (secciones) => {
      // Sumar la cantidadConfirmada de cada elemento en todas las secciones
      if (!Array.isArray(secciones)) {
        console.error("El array 'secciones' está indefinido o no es un array.");
        return 0;
      }

    const totalCantidadConfirmada = useMemo(() => {
        return calcularTotalCantidadConfirmada(seccionesArray);
      }, [seccionesArray]);

      return totalCantidadConfirmada;
    };
  
    const areAllItemsSelected = (section) => {
      return section.data.every(item => selectedItems[item.id]);
    };

    const renderSectionHeader = ({ section }: any) => {
      // const isAllSelected = areAllItemsSelected(section);
      // const isExpanded = expandedSection === section.title;

    // const toggleExpand = (sectionTitle) => {
    //   setSections((prevSections) =>
    //     prevSections.map((section) =>
    //       section.title === sectionTitle
    //         ? { ...section, isExpanded: !section.isExpanded }
    //         : section
    //     )
    //   );
    // };

      // return (
      //   // <TouchableOpacity onPress={() => toggleSection(section.title)}>
      //   //   <View style={styles.sectionHeader}>
      //   //     <Text style={[styles.sectionHeaderText, isExpanded && styles.expandedHeader]}>
      //   //       {section.title}
      //   //     </Text>
      //   //   </View>
      //   // </TouchableOpacity>
      //   <View style={styles.sectionContainer}>
      //   <TouchableOpacity onPress={() => toggleSection(section.title)}>
      //     <View style={styles.headerContainer}>
      //       <Text
      //       style={styles.headerText}>
      //         {section.title}
      //       </Text>
      //     </View>
      //   </TouchableOpacity>
      // </View>
      // );



      // return (
      //   <Text style={[styles.sectionHeader, isAllSelected && styles.sectionHeaderSelected]}>
      //     {section.title}
      //   </Text>
      // );
      <View style={styles.sectionContainer}>
      <TouchableOpacity onPress={() => toggleSection(section.title)}>
        <Text style={styles.headerText}>{section.title}</Text>
      </TouchableOpacity>
    </View>      
    };

    const toggleItemSelection = (item) => {
      setSelectedItems(prevState => ({
        ...prevState,
        [item.id]: !prevState[item.id],
      }));
    };

    const [expandedSections, setExpandedSections] = useState({}); //nuevo cambio

    // Función para manejar la expansión o colapso de una sección
    const toggleSection = (sectionTitle: string) => {
      // Si la sección ya está expandida, la colapsamos. Si no, la expandimos y colapsamos cualquier otra.
      setExpandedSection(prev => (prev === sectionTitle ? null : sectionTitle));
    };

    const renderItem = ({ item, section }: any) => {
      // if (!expandedSections[section.title]) return null; // Only render expanded sections
      if (expandedSection !== section.title) return null; // Solo renderiza los ítems de la sección expandida
      return (
        <View style={styles.itemContainer}>
          <CustomRowCamiones
            item={item}
            // index={section}
            handleUpdateCantidad={handleUpdateCantidad}
            handleUpdateChequeo={handleUpdateChequeo}
          />
        </View>
      );
    };

    return (
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <View>
          <SectionList
            // scrollEnabled={true}
            ListHeaderComponent={() => (
              <Pressable
                style={{...globalStyles.fabC, width:300, marginTop:5}} 
                onPress={()=> validarDetalleTiquete(nomUsuario, encabezado, dataDetalle)}
              >
                <Text style={globalStyles.buttonText}>Registrar Marchamos</Text>
              </Pressable>
            )}
            sections={seccionesArray}
            keyExtractor={(item, index) => item.guia + index}
            renderItem={renderItem}
            // renderSectionHeader={renderSectionHeader}
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionContainer}>
                <TouchableOpacity onPress={() => toggleSection(section.title)}>
                  <View style={styles.headerContainer}>
                    <Text
                    style={styles.headerText}>
                      {section.title}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
        </KeyboardAvoidingView>
    );
  };

  return (
    <View style={{backgroundColor:'#011b56', height:'100%'}}>
      <View style={{height:120}}>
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
            <View flexDirection="row" style={{alignContent:'center'}}>
              <Text
                style={{color: 'white', fontSize: 20, marginTop: 5, marginBottom: 0}}>
                Total de Cantidades: {getTotalUnidades(item.guia)}
              </Text>
            </View>
          </View>
        </View>
      </View>
        {dataDetalle.length > 0 ? (
          <TableDetail />
        ) : (
          <Text style={styles.headerText}>No hay detalles para mostrar.</Text>
        )}
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    width: '100%', // Las secciones ocuparán el 100% del ancho disponible
    paddingHorizontal: 5,
    paddingVertical: 8,
    marginVertical: 5,
    marginBottom:8,
    backgroundColor: '#f1f1f1',
    flex: 1, // Asegura que todas las secciones ocupen el mismo espacio
  },
  headerContainer: {
    backgroundColor: '#011b56',
    padding: 3,
    alignSelf:'center',
    width:'100%',

  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign:'center'
  },
  headerTextCompleted: {
    color: 'green',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign:'center'
  },
  itemContainer: {
    flexDirection: 'row', // Distribuye los elementos en fila
    justifyContent: 'space-between', // Asegura que los elementos se distribuyan uniformemente
    alignItems: 'center', // Centra verticalmente los elementos
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#f9f9f9',
    width:'100%',
  },
  itemText: {
    fontSize: 14,
    flex:1,
    textAlign:'center',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black', // Color predeterminado
  },
  expandedHeader: {
    color: 'blue',
  },  
  sectionHeaderSelected: {
    color: 'green', // Color cuando todos los elementos están marcados
  },
});
