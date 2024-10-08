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


export const confirmarGuia = async (
    nomUsuario:string,
    werks: string,
    lgnum: string,
    guia: string,
    cam: string,
    status: string,
    marchamo1: string,
    marchamo2: string,
    marchamo3: string,
    marchamo4: string,
    marchamo5: string,
    marchamo6: string,
    ): Promise<boolean> => {
    try{
        const url = `${RUTA}/ws_ZWM_CONFIRMA_GUIA_V2`;
        // const nomUsuario = '00000769';

        const parametros = JSON.stringify({
          ZWM_CONFIRMA_GUIA_INPUT: {
            Import:{
              IM_WERKS: werks,
              IM_LGNUM: lgnum,
              IM_GUIA: guia,
              IM_CAMION:cam,
              IM_STATUS:status,
              IM_MARCHAMO1:marchamo1,
              IM_MARCHAMO2:marchamo2,
              IM_MARCHAMO3:marchamo3,
              IM_MARCHAMO4:marchamo4,
              IM_MARCHAMO5:marchamo5,
              IM_MARCHAMO6:marchamo6,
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

        console.log("ZWM_CONFIRMA_GUIA_INPUT",config);
        // Usa await directamente en la llamada de la API
        const { data } = await informaticaApi.request<InformaticaSolicitaGuia[]>(config);
        // const { data } = await informaticaApi.request(config);
        console.log("Respuesta data Confirmar Guias: ", data);
        const resultado = data['ZWM_CONFIRMA_GUIA_OUTPUT'];

        if (resultado["Export"]["EX_ERROR"] === "X") {
          console.log(resultado["Export"]["EX_ERROR_TXT"]);
          return false; // Manejo de error si se recibe un código de error
        }

        // TODO: no se tiene claro la respuesta hasta no hacer la prueba
        if (resultado['Table_Output']['TA_INFO'] !== null) {
          return true;
          // const guias = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaGuia[];
          // const result = guias.map(GuiaMapper.informaticaGuiaToEntity);
          // return result; // Retorna la lista de guías
        } else {
          return false // Si no hay guías, retorna null
        }

    }catch (error){
        console.log("Error confirmarGuia: ",error);
        throw new Error('Error getting guias');
    }
}