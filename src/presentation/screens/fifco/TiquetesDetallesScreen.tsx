import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useTiqueteStore } from './storeTiquete';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MyIcon } from '../../components/ui/MyIcon';
import { Button, CheckBox } from '@ui-kitten/components';
import { useFocusEffect } from '@react-navigation/native';
import { globalStyles } from '../../theme/global.styles';
import { gu } from 'date-fns/locale';
import { encode } from 'base-64';
import { USUARIO, CLAVE, RUTA } from "@env";
import axios from 'axios';

type RootStackParamList = {
  TiquetesDetalles: { guia: string };
};

const procesarTiquete = async (im_status:string,im_bahia:string, 
  im_preparador:string, im_guia:string, im_picking:string, im_werks:string) =>{
  try{

    let data = JSON.stringify({
      ZWM_CONFIRMA_TARIMA_V2_NPUT: {
        "Import": {
          "IM_STATUS": im_status,
          "IM_BAHIA": im_bahia,
          "IM_PREPARADOR": im_preparador,
          "IM_GUIA": im_guia,
          "IM_PICKING": im_picking,
          "IM_WERKS": im_werks
        }
      },
    });

    const url = RUTA + '/ws_ZWM_CONFIRMA_TARIMA_V2'

    let config = {
      method: 'post',
      maxBodyLength: Infinity,
      url: url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
      },
      data: data,
    };

    axios.request(config)
      .then(response => {
        // VERIFICAR LA RESPUESTA DE ESTE ENDPOINT
        const resultado = response.data['ZWM_CONFIRMA_TARIMA_V2_OUTPUT'];
        if (resultado['Table_Output']['TA_INFO'] != null) {
          const datos = resultado['Table_Output']['TA_INFO'];
        } else {
          Alert.alert('Fallo la aplicacion');
        }
      })
      .catch(error => {
        console.log('AsignacionAutomaticaScreen, Error validando el usuario: ', error);
      });  
    } catch (error) {
      console.log("Error AsignacionAutomaticaScreen" , error);
    }
  }

type Props = NativeStackScreenProps<RootStackParamList, 'TiquetesDetalles'>;

const TiquetesDetallesScreen: React.FC<Props> = ({ route,navigation }) => {
  const { guia, nomUsuario, camion, zona } = route.params;
  const { data, updateCantidadConfirmada, toggleItemSelected } = useTiqueteStore();

  // Estado para manejar la sección expandida
  const [expandedSection, setExpandedSection] = useState<string | null>(null);


  useEffect(() =>{
    navigation.setOptions({ title:'Detalle del Tiquete' });
    console.log("Datos", data);
  },[]);


  // Filtrar datos por la guía seleccionada y agrupar por BAHIA
  const groupedData = Object.values(
    data.filter((item) => item.GUIA === guia).reduce((acc, item) => {
      if (!acc[item.BAHIA]) {
        acc[item.BAHIA] = {
          BAHIA: item.BAHIA,
          data: [],
          totalCantidadConfirmada: 0,
        };
      }
      acc[item.BAHIA].data.push(item);
      acc[item.BAHIA].totalCantidadConfirmada += item.CANTIDADCONFIRMADA;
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
    }
  };

  const confirmarProcesarTiquete = (im_status:string,im_bahia:string, 
    im_preparador:string, im_guia:string, im_picking:string, im_werks:string) => {
    // setLoading(true);
    const mensaje: string="Desea procesar el tiquete seleccionado?";
    try {    
      const respuesta = Alert.alert('Confirmación', mensaje, [
                        {
                          text: 'Cancelar',
                          onPress: () => console.log('Cancelo el proceso'),
                          style: 'cancel',
                        },
                        // {text: 'Si', onPress: () => Alert.alert(`${im_status} ${im_bahia} ${im_preparador} ${im_guia} ${im_picking} ${im_werks}`)},
                        {text: 'Si', onPress: () => procesarTiquete(im_status,im_bahia,im_preparador, im_guia, im_picking, im_werks)},
                      ]);      
    } catch (error) {
      console.log("Error AsignacionAutomaticaScree" , error);
    }
  };


  return (
    <>
    <View style={{width:400}}>
      <View style={{flexDirection:'row', padding:10, alignSelf:'center', backgroundColor:'blue', color:'white', justifyContent:'space-around'}}>
        <Text style={{...styles.sectionTitle, marginRight:30}}>TIQUETE: {guia}</Text>      
        <Text style={{...styles.sectionTitle, marginRight:30}}>ZONA: {zona}</Text>      
      </View>
      <Pressable
                style={{...globalStyles.fabC, width:300, marginTop:20, marginBottom:0}} 

                onPress={()=> validarDetalleTiquete()}
              >
                <Text style={globalStyles.buttonText}>Procesar Tiquete</Text>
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
              <Text style={{ fontSize: 16, color: uncheckedCount===0 ? 'green' :'red'}}>LINEAS SIN CHEQUEAR: {uncheckedCount}
              </Text>              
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
              <Button
                  style={{...styles.button, marginRight:20}}
                  status='success'
                  onPress={()=>{confirmarProcesarTiquete('3',item.bahia,nomUsuario,item.guia,'S',item.werks)}}
              >
                  A
              </Button>
              <TextInput
                style={styles.input}
                defaultValue={item.CANTIDADCONFIRMADA.toString()} // Cambiado a como estaba antes
                keyboardType="numeric"
                editable={!item.isSelected}
              //   value={String(item.CANTIDADCONFIRMADA)}
              //   onChangeText={(value) => handleCantidadChange(item, Number(value))}
                onEndEditing={(e) =>
                  handleConfirmQuantity(item, parseFloat(e.nativeEvent.text))}
              />
              <Button
                  style={{...styles.button, marginRight:20}}
                  status='warning'
              >
                  I
              </Button>
              <Button
                  style={{...styles.button, marginRight:10}}
                  status='danger'
              >
                  R
              </Button>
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

export default TiquetesDetallesScreen;
