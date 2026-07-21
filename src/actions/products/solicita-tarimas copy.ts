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

// DESCOMENTAR CUANDO INFORMATICA NO ESTE DISPONIBLE
//import data from '../../data/tarimas_cb_v2.json';

export const solicitaTarimas = async (nomUsuario:string): Promise<InfoItemTarima[]> => {
    try{
        // console.log("USUARIO RECIBIDO", nomUsuario);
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
          console.log("Error cargando datos solicitaTarimas: ",resultado["Export"]["EX_ERROR_TXT"]);
          return [];
        }
        else if (resultado['Table_Output']['TA_INFO'] != null) {
          //console.log('Table Output', resultado['Table_Output']['TA_INFO']);
          console.log("Datos cargados correctamente.");
          const tarimas = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaTarimas[];
          const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);

        //   result.sort((a, b) => {
        //     const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
        //     if (bahiaComparison !== 0) {
        //       return bahiaComparison;
        //     }
        //     // Si `BAHIA` es igual, ordenar por `CANTIDAD`
        //     // return b.CANTIDAD - a.CANTIDAD;
        //     return b.CANTIDADCONFIRMADA - a.CANTIDADCONFIRMADA;

        //   }
        // );

          return result; // Retorna la lista de guías
        } else {
          // Cargar datos del archivo Json
          return []; // Si no hay guías, retorna null

        }

    }catch (error){
        console.log(error);
        throw new Error('Error al recibir los datos');
    }
};

export const solicitaTarimasCb = async (nomUsuario:string, tanum: string): Promise<{mensaje:string, data:InfoItemTarima[]}> => {
  try{
      const url = `${RUTA}/ws_ZWM_SOLICITA_TARIMAS_CB_V2`;

      const parametros = JSON.stringify({
        ZWM_SOLICITA_TARIMAS_CB_V2_INPUT: {
          Import: {
            IM_PERSNR: nomUsuario,
            IM_TANUM: tanum,
          },
        },
      });
      console.log("PARAMETROS", parametros);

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

      const { data } = await informaticaApi.request<InformaticaSolicitaTarimas[]>(config);
      const resultado = data['ZWM_SOLICITA_TARIMAS_CB_V2_OUTPUT'];

      //const data = require('../../data/tarimas_v2.json');
       // Esta linea es temporal solo para usar mientras Informatica esta abajo
      // const resultado = data.ZWM_SOLICITA_TARIMAS_CB_V2_OUTPUT;
      // console.log("Respuesta data con el Usuario Interno de SAP: ", resultado);

      if (resultado["Export"]["EX_ERROR"] === "X" && resultado["Export"]["EX_ERROR_TXT"] === "Este tiquete ya está asignado"){
        return {
          'mensaje':resultado['Export']['EX_ERROR_TXT'], 
          'data':[],
        }; // Retorna la lista de guías

      }
      else if (resultado["Export"]["EX_ERROR"] === "X" && resultado["Export"]["EX_ERROR_TXT"] === "Cola ya alcanzó el tope") 
        {        
        return {
          'mensaje':resultado.Export['EX_ERROR_TXT'], 
          'data':[],
        }; // Retorna la lista de guías
      }
      else if (resultado["Export"]["EX_ERROR"] === "X" && resultado["Export"]["EX_ERROR_TXT"] === "No hay datos") 
        {        
        return {
          'mensaje':resultado.Export['EX_ERROR_TXT'], 
          'data':[],
        }; // Retorna la lista de guías
      }
      else if (resultado['Table_Output']['TA_INFO'] != null) {
        const tarimas = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaTarimas[];
        const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);
        console.log("Datos de Tiquetes escaneado.", result);

        // result.sort((a, b) => {
        //   const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
        //   if (bahiaComparison !== 0) {
        //     return bahiaComparison;
        //   }
        //   // Si `BAHIA` es igual, ordenar por `CANTIDAD`
        //   // return b.CANTIDAD - a.CANTIDAD;
        //   return b.CANTIDADCONFIRMADA - a.CANTIDADCONFIRMADA;

        // });

        return {
          mensaje: "Datos cargados correctamente.",
          data: result,
        };
      } else {
        return {
          'mensaje': resultado['Export']['EX_ERROR_TXT'], 
          'data': [],
        };
      }

  }catch (error){
      console.log(error);
      throw new Error('Error al recibir los datos');
  }
};


export const solicitaTarimasCbPendientes = async (nomUsuario:string): Promise<InfoItemTarima[]> => {
    try{
        console.log("USUARIO RECIBIDO", nomUsuario);
        const url = `${RUTA}/ws_ZWM_SOLICITA_TARIMAS_CB_V2`;

        const parametros = JSON.stringify({
          ZWM_SOLICITA_TARIMAS_CB_V2_INPUT: {
            Import: {
              IM_PERSNR: nomUsuario,
              IM_TANUM: '9999999999',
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
        const resultado = data['ZWM_SOLICITA_TARIMAS_CB_V2_OUTPUT'];

        if (resultado["Export"]["EX_ERROR"] === "X") {
          console.log(resultado["Export"]["EX_ERROR_TXT"]);
          return [];
        }
        else if (resultado['Table_Output']['TA_INFO'] != null) {
          //console.log('Table Output', resultado['Table_Output']['TA_INFO']);
          console.log("Datos de Tiquetes Pendientes cargados correctamente.");
          const tarimas = resultado['Table_Output']['TA_INFO'] as InformaticaSolicitaTarimas[];
          const result = tarimas.map(TarimaMapper.informaticaTarimaToEntity);

          // result.sort((a, b) => {
          //   const bahiaComparison = a.BAHIA - b.BAHIA;  // Comparación numérica
          //   if (bahiaComparison !== 0) {
          //     return bahiaComparison;
          //   }
          //   // Si `BAHIA` es igual, ordenar por `CANTIDAD`
          //   // return b.CANTIDAD - a.CANTIDAD;
          //   return b.CANTIDADCONFIRMADA - a.CANTIDADCONFIRMADA;
          // });

          console.log("Total de tiquetes pendientes:", result.length);
          return result; // Retorna la lista de guías
        } else {
          // Cargar datos del archivo Json
          return []; // Si no hay guías, retorna null

        }

    }catch (error){
        console.log(error);
        throw new Error('Error al recibir los datos');
    }
};
