import type { Guia } from "../../domain/entities/guia";
import { InfoItem } from "../../interfaces/appInterfaces";
import type { InformaticaSolicitaGuia } from "../interfaces/zwm_solicita_guia_v2_output";


export class GuiaMapper {
    static informaticaGuiaToEntity( informaticaGuia: InformaticaSolicitaGuia): InfoItem{
        return {
            BAHIA:         parseInt(informaticaGuia.BAHIA,10),
            STATUS_GUIA:   informaticaGuia.STATUS_GUIA ? informaticaGuia.STATUS_GUIA : '',
            ZONA:          informaticaGuia.ZONA,
            WERKS:         informaticaGuia.WERKS,
            PERNR:         informaticaGuia.PERNR,
            CAMION_REASIG: informaticaGuia.CAMION_REASIG ? informaticaGuia.CAMION_REASIG : '',
            MANDT:         informaticaGuia.MANDT,
            STATUS_LINEA:  informaticaGuia.STATUS_LINEA ? informaticaGuia.STATUS_LINEA : '',
            CAMION:        informaticaGuia.CAMION,
            RUTA:          informaticaGuia.RUTA,
            LGNUM:         informaticaGuia.LGNUM,
            CANTIDAD:      informaticaGuia.CANTIDAD,
            CANTIDADCONFIRMADA:      informaticaGuia.CANTIDAD,
            MATNR:         informaticaGuia.MATNR,
            MAKTX:         informaticaGuia.MAKTX,
            AUXILIAR:      informaticaGuia.AUXILIAR,
            GUIA:          informaticaGuia.GUIA,
            SNAME:         informaticaGuia.SNAME,
            STATUS_TIQ:    informaticaGuia.STATUS_TIQ,
            IND_CHEQUEO:   informaticaGuia.IND_CHEQUEO,
            IND_PICKING:   informaticaGuia.IND_PICKING,
            VIAJE:         informaticaGuia.VIAJE,
            MUELLE:        informaticaGuia.MUELLE,
            TIPO_TARIMA:   informaticaGuia.TIPO_TARIMA,
            OT:   informaticaGuia.OT,
        };
    }
}