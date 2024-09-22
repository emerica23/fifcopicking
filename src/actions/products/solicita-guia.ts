import { informaticaApi } from '../../config/api/informaticaApi';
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


export const solicitaGuias = async () => {
    try{
        const url = `${RUTA}/ws_ZWM_SOLICITA_GUIA_V2`;
        const nomUsuario = '00000769';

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
        const { data } = await informaticaApi.request<InformaticaSolicitaGuia[]>(config)
            .then( response =>{
                const resultado = response.data['ZWM_SOLICITA_GUIA_V2_OUTPUT'];
                if (resultado["Export"]["EX_ERROR"] ==="X"){
                    console.log(resultado["Export"]["EX_ERROR_TXT"])
                }else{
                    if (resultado['Table_Output']['TA_INFO'] != null) {
                        const guias = resultado['Table_Output']['TA_INFO']<InformaticaSolicitaGuia[]>;
                        console.log('GUIAS: ', guias.map(GuiaMapper.informaticaGuiaToEntity));
                        return guias.map(GuiaMapper.informaticaGuiaToEntity);
                    }
                }
            });
    }catch (error){
        console.log(error);
        throw new Error('Error getting guias');
    }
}