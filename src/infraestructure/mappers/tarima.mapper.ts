import { InfoItemTarima } from "../../interfaces/appInterfaces";
import type { InformaticaSolicitaTarimas } from "../interfaces/zwm_solicita_tarimas_v2_output";


export class TarimaMapper {
    static informaticaTarimaToEntity( informaticaTarima: InformaticaSolicitaTarimas): InfoItemTarima{
        let viaje = '';
        let ot = '';

        if (informaticaTarima.VIAJE.includes('|')){
            const temp = informaticaTarima.VIAJE.split('|');
            if (temp.length > 1){
                viaje = temp[0];
                ot = temp[1];
            }
        } else {
            viaje = informaticaTarima.VIAJE;
            ot = '';
        }

        console.log("Viaje: ", viaje, " OT: ", ot);
        return {
            MAKTX:         informaticaTarima.MAKTX,
            ENAME:         informaticaTarima.ENAME,
            BAHIA:         parseInt(informaticaTarima.BAHIA,10),
            ZONA:          informaticaTarima.ZONA,
            WERKS:         informaticaTarima.WERKS,
            IDAREA:        informaticaTarima.IDAREA,
            PERNR:         informaticaTarima.PERNR,
            GUIA:          informaticaTarima.GUIA,
            STATUS_TIQ:    informaticaTarima.STATUS_TIQ,
            DESCRIPCION:   informaticaTarima.DESCRIPCION,
            MANDT:         informaticaTarima.MANDT,
            HORA_IMPRESION: informaticaTarima.HORA_IMPRESION,
            STATUS_LINEA:  informaticaTarima.STATUS_LINEA,
            CAMION:        informaticaTarima.CAMION,
            RUTA:          informaticaTarima.RUTA,
            VIAJE:         viaje,
            FECHA_IMPRESION: informaticaTarima.FECHA_IMPRESION,
            LGNUM:         informaticaTarima.LGNUM,
            CANTIDAD:      informaticaTarima.CANTIDAD,
            CANTIDADCONFIRMADA:      informaticaTarima.CANTIDAD,
            MATNR:         informaticaTarima.MATNR,
            CODIGOCAUSARECHAZO: '',
            CAUSARECHAZO: '',
            OT:            ot
        };
    }
}