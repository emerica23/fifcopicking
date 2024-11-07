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
import jsonData from '../../../tarimas.json';

export const solicitaTarimas = async (nomUsuario:string): Promise<InfoItemTarima[]> => {
    try{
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
          console.log(resultado["Export"]["EX_ERROR_TXT"]);
          return null;
        }
        else if (resultado['Table_Output']['TA_INFO'] != null) {
          const tarimas = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaTarimas[];
          console.log("TARIMAS", tarimas);
          const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);
          // console.log("GUIAS OPTIMIZADA", result);
          return result; // Retorna la lista de guías
        } else {
          return null; // Si no hay guías, retorna null
        }

    }catch (error){
        console.log(error);
        throw new Error('Error getting tarimas');
    }
}