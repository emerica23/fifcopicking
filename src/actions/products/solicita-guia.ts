import { informaticaApi } from '../../config/api/informaticaApi';
import { Guia } from '../../domain/entities/guia';
import { InformaticaSolicitaGuia } from '../../infraestructure/interfaces/zwm_solicita_guia_v2_output';
import { GuiaMapper } from '../../infraestructure/mappers/guia.mapper';
import { STAGE, 
    API_URL as PROD_URL, 
    API_URL_ANDROID,
    RUTA,
    USUARIO,
    CLAVE
 } from '@env';
 import { encode } from 'base-64';
import { InfoItem } from '../../interfaces/appInterfaces';
import { Alert } from 'react-native';


export const solicitaGuias = async (nomUsuario:string): Promise<InfoItem[]> => {
    try{
        const url = `${RUTA}/ws_ZWM_SOLICITA_GUIA_V2`;
        // const nomUsuario = '00005339';

        const parametros = JSON.stringify({
          ZWM_SOLICITA_GUIA_V2_NPUT: {
            Import: {
              IM_PERSNR: nomUsuario,
            },
          },
        });
  
        const config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: url,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
          },
          data: parametros,
        };

        // COMENTAR CUANDO INFORMATICA NO ESTE DISPONIBLE
        const { data } = await informaticaApi.request<InformaticaSolicitaGuia[]>(config);
        const resultado = data['ZWM_SOLICITA_GUIA_V2_OUTPUT'];
        console.log('solicitaGuias - Resultado de la API:', resultado);
      // const data = require('../../data/ws_zwm_solicita_guia_v2.json');
      // const resultado = data.ZWM_SOLICITA_GUIA_V2_OUTPUT;
        
        if (resultado["Export"]["EX_ERROR"] === "X") {
          console.log(resultado["Export"]["EX_ERROR_TXT"]);
          return []; // Manejo de error si se recibe un código de error
        }
    
        if (resultado['Table_Output']['TA_INFO'] != null) {
          const guias = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaGuia[];
          // console.log("GUIAS", guias);
          const result = guias.map(GuiaMapper.informaticaGuiaToEntity);

          // result.sort((a, b) => {
          //   const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
          //   if (bahiaComparison !== 0) {
          //     return bahiaComparison;
          //   }
          //   // Si `BAHIA` es igual, ordenar por `CANTIDAD`
          //   return b.CANTIDADCONFIRMADA - a.CANTIDADCONFIRMADA;
          // });

          return result; // Retorna la lista de guías
        } else {
          return []; // Si no hay guías, retorna null
        }

    }catch (error){      
        console.log(error);
        console.log("Error response", error.response.data.message);
        if (error.response.status === 500)  {
          Alert.alert("Atencion", error.response.data.message || "No hay guias asignadas");
        }else{
          throw new Error('Error getting guias');
        }
    }
}