import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useStore } from './store';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MyIcon } from '../../components/ui/MyIcon';
import { CheckBox } from '@ui-kitten/components';
import { useFocusEffect } from '@react-navigation/native';
import { globalStyles } from '../../theme/global.styles';
import { gu } from 'date-fns/locale';

type RootStackParamList = {
  CamionesDetalles: { guia: string };
};

type Props = NativeStackScreenProps<RootStackParamList, 'CamionesDetalles'>;

const CamionesDetallesScreen: React.FC<Props> = ({ route,navigation }) => {
  const { guia, nomUsuario, camion, viaje, muelle, zona } = route.params;
  const { data, updateCantidadConfirmada, toggleItemSelected } = useStore();

  // Estado para manejar la sección expandida
  const [expandedSection, setExpandedSection] = useState<string | null>(null);


  useEffect(() =>{
    navigation.setOptions({ title:'Detalle de la guia del camion' });      
  },[]);


  // Filtrar datos por la guía seleccionada y agrupar por BAHIA
  const groupedData = Object.values(
    data.filter((item) => item.GUIA === guia).reduce((acc, item) => {
      if (!acc[item.BAHIA]) {
        acc[item.BAHIA] = {
          BAHIA: item.BAHIA,
          ZONA: item.ZONA,
          AUXILIAR: item.AUXILIAR,
          TIPOTARIMA:item.TIPO_TARIMA,
          CHEQUEADOR:item.PERNR,
          data: [],
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.BAHIA].data.push(item);
      acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
      console.log("DATOS CAMION FILTRADO",acc);
      return acc;
    }, {} as { [key: string]: { BAHIA: string; data: any[]; totalCantidadConfirmada: number } })
  );

  const handleToggleSection = (bahia: string) => {
    setExpandedSection(expandedSection === bahia ? null : bahia); // Alterna entre expandir y contraer la sección
  };

  const validarDetalleTiquete = () => {
    const lineasPendientes = data.some(item => item.isSelected === false && item.GUIA === guia);
    if (lineasPendientes) {
      Alert.alert("Error", "Hay líneas sin Aprobar!");
    } else {
      const dataDetalle = data.filter(item => item.GUIA === guia);
      const encabezado = {
        'werks': dataDetalle[0].WERKS,
        'lgnum': dataDetalle[0].LGNUM,
        'guia': guia,
        'cam': dataDetalle[0].CAMION,
      }
      navigation.navigate('MarchamosScreen', { nomUsuario, encabezado, dataDetalle });
    }
  };

  const handleConfirmQuantity = (item: typeof data[0], newQuantity: number) => {
    if (newQuantity < item.CANTIDAD) {
      Alert.alert(
        `Confirmación del producto \n ${item.MAKTX}`,
        `La cantidad ingresada: ${newQuantity} \n Es menor a la cantidad original ${item.CANTIDAD}. \n ¿Desea continuar?`,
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
      console.log("CamionesDetallesScreen", data);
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
    <View style={{width:400}}>
      <View style={{flexDirection:'row', padding:10, alignSelf:'center', backgroundColor:'blue', color:'white', justifyContent:'space-around'}}>
      <Text style={{...styles.sectionTitle, marginRight:30}}>CAMION: {camion}</Text>
      <Text style={{...styles.sectionTitle, marginRight:30}}>GUIA: {guia}</Text>      
      </View>
      <View style={{flexDirection:'row', padding:10, alignSelf:'center', backgroundColor:'blue', color:'white', justifyContent:'space-around'}}>
        <Text style={{...styles.sectionTitle, marginRight:30}}>VIAJE: {viaje}</Text>
        <Text style={{...styles.sectionTitle, marginRight:30}}>MUELLE: {muelle}</Text>      
        <Text style={{...styles.sectionTitle, marginRight:30}}>ZONA: {zona}</Text>      
      </View>
      <Pressable
                style={{...globalStyles.fabC, width:300, marginTop:20, marginBottom:0}} 

                onPress={()=> validarDetalleTiquete()}
              >
                <Text style={globalStyles.buttonText}>Registrar Marchamos</Text>
      </Pressable>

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
              <Text style={styles.sectionTitle}>NUMERO DE BAHIA: {section.BAHIA}</Text>
              <Text style={styles.sectionTitle}>TOTAL UNIDADES DE PRODUCTO POR HABIA: { section.totalCantidadConfirmada}</Text>
              <Text style={{ fontSize: 16, color: uncheckedCount===0 ? 'green' :'red'}}>LINEAS SIN CHEQUEAR: {uncheckedCount}</Text>
              <CheckBox
                  // checked={item.isSelected}
                  checked={false}
                  // onChange={()=> onCheckedChange(item)}
                  onChange={()=> onCheckedChange(undefined)}>
                  {evaProps => <Text style={{...styles.sectionTitle, marginLeft:10}}>CHEQUEADO</Text>}
              </CheckBox>
              <Text style={styles.sectionTitle}>ALISTADOR: {section.AUXILIAR}</Text>
              <Text style={styles.sectionTitle}>CHEQUEADOR: {section.CHEQUEADOR}</Text>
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
                editable={false}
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
