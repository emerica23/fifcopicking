import React, { memo, useEffect, useState } from 'react';
import { View, Text, SectionList, TextInput, Alert, StyleSheet, TouchableOpacity, Pressable, Modal, ScrollView, FlatList } from 'react-native';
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
import CausasRechazoModal from './CausasRechazoModal';
import { confirmarTiquete } from '../../../actions/products/confirmarTiquete';
import { statusLineaTarima } from '../../../actions/products/statusLineaTarima';
import { useTarimaCbStore } from './storeTarimasCb';


export const procesarTiquete = async (im_status:string,im_bahia:string, 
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
          if (resultado['Export']['EX_ERROR'] === null) {
            const datos = resultado['Export']['EX_ERROR_TXT'];
            Alert.alert("linea procesada","Exitoso");
          } else {
            Alert.alert('Fallo la aplicacion');
          }
        })
        .catch(error => {
          console.log('TiqueteDetallesScreen, Error validando el usuario: ', error);
        });  
      } catch (error) {
        console.log("Error AsignacionAutomaticaScreen" , error);
      }
    }
  
    