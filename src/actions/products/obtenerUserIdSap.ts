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


export const obtenerUserIdsap = async (
    nomUsuario:string,
    ): Promise<any> => {
    try{
        // if (nomUsuario === 'uidext1156'){
        //   return '00005339';
        // }
        // else if (nomUsuario.toLowerCase() === 'jeuder.parra'){
        //   return '00018454';
        // }
        // else if (nomUsuario.toLowerCase() === 'ricky.martinez'){
        //   return '00013331';
        // }
        // else if (nomUsuario.toLowerCase() === 'marvin.vega'){
        //   return '00005339';
        // }
        if (nomUsuario === ''){
          console.log('USUARIO VACIO');
        }
        else{
          const url = `${RUTA}/ws_ZWM_VALIDA_USUARIO_V2`;

          const parametros = JSON.stringify({
              ZWM_VALIDA_USUARIO_V2_INPUT: {
                  'Import': {
                      'PI_CLAVE': '769',
                      'PI_USUARIO': nomUsuario,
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

          // Usa await directamente en la llamada de la API
          // COMENTADO TEMPORALMENTE PARA HACER PRUEBAS
          const { data } = await informaticaApi.request(config);
          // descomentar cuando se vuelva a tener acceso a Informatica

          // CUANDO INFORMATICA NO RESPONDE
          // Este linea es temporal solo para usar mientras INformatica esta abajo
          //const data = { "ZWM_VALIDA_USUARIO_V2_OUTPUT": {"Export":{"EX_ERROR":null,"EX_ERROR_TXT":"00005339"}}};


          console.log("Respuesta data con el Usuario Interno de SAP: ", data);
          const resultado = data['ZWM_VALIDA_USUARIO_V2_OUTPUT'];

          if (resultado["Export"]["EX_ERROR"] === "X") {
            console.log(resultado["Export"]["EX_ERROR_TXT"]);          
            return null;
          }else{
              console.log(resultado["Export"]["EX_ERROR_TXT"]);          
              return resultado["Export"]["EX_ERROR_TXT"];  
          }
        }
    }catch (error){
        console.log("Error Obteniendo el Usuario de SAP: ",error);
        throw new Error('Error getting Sap UserId');
    }
}