import {StackScreenProps} from '@react-navigation/stack';
import React, { useEffect, useState } from 'react';
import { View, Text, SectionList, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { CheckBox, Button, Icon, IconElement, Layout } from '@ui-kitten/components';
import { USUARIO, CLAVE, RUTA } from "@env";
import { encode } from 'base-64';
import axios from 'axios';
import { useSectionStore } from './useSectionStore';
import { ProductsStackParams } from '../../navigation/ProductsNavigator';
import { globalStyles } from '../../theme/global.styles';
import { MyIcon } from '../../components/ui/MyIcon';

// Simulación de carga de datos desde el archivo JSON
// const jsonData = require('./data.json');  // Asegúrate de que la ruta sea correcta


const procesarTiquete =async (im_status:string,im_bahia:string, 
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

      const url = RUTA + '/ws_ZWM_CONFIRMA_TARIMA_V2';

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
                        {text: 'Si', onPress: () => Alert.alert(`${im_status} ${im_bahia} ${im_preparador} ${im_guia} ${im_picking} ${im_werks}`)},
                        // {text: 'Si', onPress: () => procesarTiquete(im_status,im_bahia,im_preparador, im_guia, im_picking, im_werks)},
                      ]);      
    } catch (error) {
      console.log("Error AsignacionAutomaticaScree" , error);
    }
  };


interface Props
extends StackScreenProps<ProductsStackParams, 'DetalleTiqueteScreen'> {}  


export const ChequeoCamionDetalleScreen = ({navigation, route}: Props) => {  
  const {nomUsuario} = route.params.nomUsuario;
  const {guia,cam,viajes,zona,mj} = route.params.item;
  const dataDetalle = route.params.dataDetalle;
  const [cantidad, setCantidad] = useState(0);

  const [loading, setLoading] = useState(false);
  const { sections, toggleCheckbox, updateCantidad, loadSections } = useSectionStore();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

    // setLoading(false);

    useEffect(() => {
      // Cargar los datos del archivo JSON al iniciar el componente
      // loadSections(jsonData.ZWM_SOLICITA_TARIMAS_V2_OUTPUT.Table_Output.TA_INFO);
      navigation.setOptions({title:'Detalle del Tiquete' });
      loadSections(dataDetalle);

    }, [loadSections]);
    
  
    const handleToggleSection = (sectionBahia: string) => {
      setExpandedSection((prevSection) => (prevSection === sectionBahia ? null : sectionBahia));
    };
        
    const handleCantidadChange = (bahia:string, id: string, cantidad: number, cantidadConfirmada: number) => {
      // Verificar si la cantidad confirmada es menor que la cantidad original
      if (cantidadConfirmada < cantidad) {
          Alert.alert(
              'Confirmación',
              'La cantidad confirmada es menor a la cantidad inicial. ¿Desea continuar?',
              [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Aceptar', onPress: () => updateCantidad(bahia, id, cantidadConfirmada) },
              ]
          );
      } else {
          // Si no es menor, se puede actualizar la cantidad
          updateCantidad(bahia, id, cantidadConfirmada);
      }
    };

    const actualizarCantidad = (item:any, newCantidad: number) => {
      const parsedCantidad = newCantidad;
      if (isNaN(parsedCantidad)) return;
  
      if (parsedCantidad < item.cantidad && item.status === 'Pendiente') {
        Alert.alert(
          'Confirmación',
          `La cantidad ingresada (${parsedCantidad}) es menor que la original (${item.cantidad})`,
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Aceptar', onPress: () => {
                item.cantidadConfirmada = parsedCantidad;
                // actualizarCantidad(item, parsedCantidad);
            }}         
          ]
        );
      } else {
        // handleUpdateCantidad(item.guia, parsedCantidad);
        // actualizarCantidad(item, parsedCantidad);
      }
    };
      
    return (
      <>
      <View style={{backgroundColor:'#011b56'}}>
          <View flexDirection="row">
            <View style={{marginLeft:10}}>
              <Text style={{fontSize: 20, color:"white", alignContent:'center'}}>
                Número de Tiquete: {guia}
              </Text>
              <View flexDirection="row" style={{alignContent:'center'}}>
                  <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                      Camion: {cam}
                  </Text>
                  <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                    Viaje: {viajes}
                  </Text>
              </View>
              <View flexDirection="row" style={{alignContent:'center'}}>
                <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                  Muelle: {mj}
                </Text>
                <Text style={{...globalStyles.cellExGrde, fontSize: 18}}>
                  Zona: {zona}
                </Text>
              </View>
              {/* <View flexDirection="row" style={{alignContent:'center'}}>
                <Text
                  style={{color: 'white', fontSize: 20, marginTop: 5, marginBottom: 0}}>
                  Total de Cantidades: {getTotalUnidades(item.guia)}
                </Text>
              </View> */}
            </View>
          </View>
      </View>
      <View style={{backgroundColor:'#011b56'}}>
      <SectionList
        sections={sections}
        keyExtractor={(item, index) => item.id + index}
        renderItem={({ item, index, section }) =>
          expandedSection === section.bahia ? (
            <View style={styles.itemContainer}>
                <View style={{flexDirection:'row', padding:3, flex:1}}>
                    <MyIcon name={item.checked ? 'checkmark-square-outline' : 'alert-triangle-outline'} color={item.checked ? 'green' : 'yellow'} />
                    <Text style={{...styles.itemText, paddingRight:30}}>Bahía: {section.bahia}</Text>
                    <Text style={{...styles.itemText, paddingRight:30}}>Codigo: {item.codigoMaterial}</Text>
                </View>
                <View>
                  <Text style={styles.itemText}>Descripción: {item.descripcion}</Text>
                </View>
                <View style={{flexDirection:'row', padding:3, flex:1, alignSelf:'center', alignItems:'center'}}>
                    <Button
                        style={{...styles.button, marginRight:20}}
                        status='success'
                        onPress={()=>{confirmarProcesarTiquete('3',item.bahia,nomUsuario,item.guia,'S',item.werks)}}
                    >
                        A
                    </Button>
                    <TextInput
                        style={{...styles.input, paddingRight:5, marginRight:20}}
                        keyboardType="numeric"
                        defaultValue={item.cantidadConfirmada.toString()}
                        value={cantidad}
                        onChangeText={setCantidad}
                        // editable={!item.checked}  // Deshabilitar cuando el checkbox esté marcado
                        editable={false}  // Deshabilitar cuando el checkbox esté marcado
                        // onBlur={() => actualizarCantidad(item, cantidad)}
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
                    <CheckBox
                        checked={item.checked}
                        disabled={item.checked}
                        onChange={() => toggleCheckbox(section.bahia, item.id)}
                    />

                </View>
            </View>
          ) : null
        }
        renderSectionHeader={({ section }) => (
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => handleToggleSection(section.bahia)}
          >
            <Text style={styles.sectionTitle}>
              {`Bahía ${section.bahia} - Total Cantidad: ${section.totalCantidad}`}
            </Text>
          </TouchableOpacity>
        )}
      />
      </View>
      <View>
        <TouchableOpacity onPress={()=> {console.log("CONTENIDO DEL STORE", dataDetalle)}}>
          <Text>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </>      
    );
  };
  
  
  const styles = StyleSheet.create({
    sectionHeader: {
      padding: 10,
      backgroundColor: 'blue',
      // backgroundColor: '#f2f2f2',
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color:'yellow',      
    },
    itemContainer: {
      padding: 10,
      borderBottomWidth: 1,
      borderBottomColor: '#ccc',
    },
    itemText: {
      fontSize: 16,
      color:'white',
    },
    input: {
      borderWidth: 1,
      borderColor: '#ccc',
      padding: 5,
      marginVertical: 5,
      textAlign:'right',
      fontSize:18,
      width: 80,
      color:'white',
    },
    button:{
      borderRadius:10,
      margin:2,
      fontWeight:'bold',
    },
  });