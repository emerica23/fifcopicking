import { InfoItemTarima } from "../../interfaces/appInterfaces";
import type { InformaticaSolicitaTarimas } from "../interfaces/zwm_solicita_tarimas_v2_output";


export class TarimaMapper {
    static informaticaTarimaToEntity( informaticaTarima: InformaticaSolicitaTarimas): InfoItemTarima{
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
            VIAJE:         informaticaTarima.VIAJE,
            FECHA_IMPRESION: informaticaTarima.FECHA_IMPRESION,
            LGNUM:         informaticaTarima.LGNUM,
            CANTIDAD:      informaticaTarima.CANTIDAD,
            CANTIDADCONFIRMADA:      parseInt(informaticaTarima.CANTIDAD,10),
            MATNR:         informaticaTarima.MATNR,
            CODIGOCAUSARECHAZO: '',
            CAUSARECHAZO: '',
        };
    }
}