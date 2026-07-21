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


export const statusLineaTarima = async (
  lista: any[]
    ): Promise<void> => {
    try{
        const url = `${RUTA}/ws_STATUS_LINEA_TARIMA_V2`;
        // const nomUsuario = '00005339';
        // console.log("LISTA",lista);
        lista.forEach(async (item)=>{
          const parametros = JSON.stringify({
            ZWM_STATUS_LINEA_TARIMA_V2_INPUT: {
              Import:{
                IM_CANTIDAD_CONFIRMADA: item.CANTIDADCONFIRMADA,
                IM_CANTIDAD_TIQUETE: item.CANTIDAD,
                IM_STATUS: item.CODIGOCAUSARECHAZO,
                IM_BAHIA: item.BAHIA,
                IM_MATNR: item.MATNR,
                IM_GUIA: item.GUIA,
                IM_WERKS: item.WERKS,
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
  
          console.log("ZWM_STATUS_LINEA_TARIMA_V2_INPUT",config);

          const { data } = await informaticaApi.request(config);
          console.log('Respuesta en data Status Linea: ', data);

          const resultado = data['ZWM_STATUS_LINEA_TARIMA_V2_OUTPUT'];
  
          if (resultado["Export"]["EX_ERROR"] === "X") {
            console.log(resultado["Export"]["EX_ERROR_TXT"]);
            return false; // Manejo de error si se recibe un código de error
          }else{
            return true;
          }      
        });

    }catch (error){
        console.log(error);
        throw new Error('Error getting guias');
    }
}