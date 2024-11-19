import { informaticaApi } from '../../config/api/informaticaApi';
import { Tarima } from '../../domain/entities/tarima';
import { InformaticaSolicitaTarimas } from '../../infraestructure/interfaces/zwm_solicita_tarimas_v2_output';
import { TarimaMapper } from '../../infraestructure/mappers/tarima.mapper';
import { STAGE, 
    API_URL as PROD_URL, 
    API_URL_ANDROID,
    RUTA,
    USUARIO,
    CLAVE
 } from '@env';
 import { encode } from 'base-64';
import { InfoItemTarima } from '../../interfaces/appInterfaces';
import { ZWM_SOLICITA_TARIMAS_V2_OUTPUT } from '../../data/dataTiquetes.json';

export const solicitaTarimas = async (nomUsuario:string): Promise<InfoItemTarima[]> => {
    try{
        console.log("USUARIO RECIBIDO", nomUsuario);
        const url = `${RUTA}/ws_ZWM_SOLICITA_TARIMAS_V2`;

        const parametros = JSON.stringify({
          ZWM_SOLICITA_TARIMAS_V2_INPUT: {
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

        // Usa await directamente en la llamada de la API
        const { data } = await informaticaApi.request<InformaticaSolicitaTarimas[]>(config);
        const resultado = data['ZWM_SOLICITA_TARIMAS_V2_OUTPUT'];

        if (resultado["Export"]["EX_ERROR"] === "X") {
          
          // console.log(resultado["Export"]["EX_ERROR_TXT"]);
          // return null;

          // Cuando el api no retorne datos, usar los datos quemados en el JSON
          const tarimas = ZWM_SOLICITA_TARIMAS_V2_OUTPUT.Table_Output.TA_INFO as InformaticaSolicitaTarimas[];
          const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);
          result.sort((a, b) => {
            const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
            if (bahiaComparison !== 0) {
              return bahiaComparison;
            }
            // Si `BAHIA` es igual, ordenar por `CANTIDAD`
            return b.CANTIDAD - a.CANTIDAD;
          });
          return result;
        }
        else if (resultado['Table_Output']['TA_INFO'] != null) {
          const tarimas = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaTarimas[];
          const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);

          result.sort((a, b) => {
            const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
            if (bahiaComparison !== 0) {
              return bahiaComparison;
            }
            // Si `BAHIA` es igual, ordenar por `CANTIDAD`
            // return b.CANTIDAD - a.CANTIDAD;
            return b.CANTIDADCONFIRMADA - a.CANTIDADCONFIRMADA;

          });

          return result; // Retorna la lista de guías
        } else {
          // Cargar datos del archivo Json
          return null; // Si no hay guías, retorna null

        }

    }catch (error){
        console.log(error);
        throw new Error('Error getting tarimas');
    }
}