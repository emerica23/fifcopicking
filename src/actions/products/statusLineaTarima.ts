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
    // nomUsuario:string,
    // cantidadConfirmada: string,
    // cantidadTiquete: string,
    // status: string,
    // bahia: string,
    // matnr: string,
    // guia: string,
    // werks: string,
    ): Promise<boolean> => {
    try{
        const url = `${RUTA}/ws_STATUS_LINEA_TARIMA_V2`;
        // const nomUsuario = '00000769';
        // console.log("LISTA",lista);
        lista.forEach((item)=>{
          console.log(`Bahia:${item.bahia}`);

          const parametros = JSON.stringify({
            ZWM_STATUS_LINEA_TARIMA_V2_INPUT: {
              Import:{
                IM_CANTIDAD_CONFIRMADA: item.cantidadConfirmada ?? item.cantidad,
                IM_CANTIDAD_TIQUETE: item.cantidad,
                IM_STATUS: '0003',
                IM_BAHIA: item.bahia,
                IM_MATNR: item.codigoMaterial,
                IM_GUIA: item.guia,
                IM_WERKS: item.werks,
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
  
          console.log("CONFIG",config);
          // // Usa await directamente en la llamada de la API
          // // const { data } = await informaticaApi.request<InformaticaSolicitaGuia[]>(config);
          // const resultado = data['ZWM_STATUS_LINEA_TARIMA_V2_OUTPUT'];
  
          // if (resultado["Export"]["EX_ERROR"] === "X") {
          //   console.log(resultado["Export"]["EX_ERROR_TXT"]);
          //   return false; // Manejo de error si se recibe un código de error
          // }
      
          // if (resultado['Table_Output']['TA_INFO'] !== null) {
          //   return true;
          //   // const guias = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaGuia[];
          //   // const result = guias.map(GuiaMapper.informaticaGuiaToEntity);
          //   // return result; // Retorna la lista de guías
          // } else {
          //   return false // Si no hay guías, retorna null
          // }
        });
        // '00000769',
        // dataDetalle.cantidadConfirmada,
        // dataDetalle.cantidad,
        // '0005',
        // dataDetalle.bahia,
        // dataDetalle.matnr,
        // dataDetalle.guia,
        // dataDetalle.werks

    }catch (error){
        console.log(error);
        throw new Error('Error getting guias');
    }
}