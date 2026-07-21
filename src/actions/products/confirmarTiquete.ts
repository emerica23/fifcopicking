import { informaticaApi } from '../../config/api/informaticaApi';
import { Guia } from '../../domain/entities/guia';
import { InformaticaSolicitaGuia } from '../../infraestructure/interfaces/zwm_solicita_guia_v2_output';
import { STAGE, 
    API_URL as PROD_URL, 
    API_URL_ANDROID,
    RUTA,
    USUARIO,
    CLAVE
 } from '@env';
 import { encode } from 'base-64';


export const confirmarTiquete = async (
  status: string,
  bahia: string,
  preparador:string,
  guia: string,
  picking: string,
  werks: string,
    ): Promise<boolean> => {
    try{
        const url = `${RUTA}/ws_ZWM_CONFIRMA_TARIMA_V2`;

        const parametros = JSON.stringify({
          ZWM_CONFIRMA_TARIMA_V2_NPUT: {
            Import:{
              "IM_STATUS": status,
              "IM_BAHIA": bahia,
              "IM_PREPARADOR": preparador,
              "IM_GUIA": guia,
              "IM_PICKING": picking,
              "IM_WERKS": werks,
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

        console.log("ZWM_CONFIRMA_TARIMA_V2_NPUT",config);
        // Usa await directamente en la llamada de la API
        const { data } = await informaticaApi.request<InformaticaSolicitaGuia[]>(config);
        // const { data } = await informaticaApi.request(config);
        console.log("Respuesta data Confirmar Tiquete: ", data);
        const resultado = data['ZWM_CONFIRMA_TARIMA_V2_OUTPUT'];

        if (resultado["Export"]["EX_ERROR"] === "X") {
          console.log(resultado["Export"]["EX_ERROR_TXT"]);
          return false; // Manejo de error si se recibe un código de error
        }else if(resultado["Export"]["EX_ERROR"] === null) {
          return true;
        }

        // // TODO: no se tiene claro la respuesta hasta no hacer la prueba
        // if ('TA_INFO' in resultado && resultado['Table_Output']['TA_INFO'] !== null) {
        //   return true;
        // } else {
        //   return false; // Si no hay guías, retorna null
        // }

    }catch (error){
        console.log("Error confirmarTarima: ",error);
        throw new Error('Error getting tarima');
    }
}