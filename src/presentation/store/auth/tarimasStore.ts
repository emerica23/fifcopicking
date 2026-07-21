import { create } from 'zustand';
import { solicitaTarimas } from '../../../actions/products/solicita-tarimas';
import { InfoItemTarima } from '../../../interfaces/appInterfaces';
// import { StorageAdapter } from '../../../config/adapters/storage-adapter';


interface DetalleItem {
    id: string;
    codigoMaterial: string;
    guia: string;
    color: string;
    cantidad: number;
    descripcion: string;
    status: string;
    bahia: string;
    cantidadConfirmada: number;
}

interface CamionItem{
    id: string;
    color: string;
    werks: string;
    lgnum: string;
    guia: string;
    cam: string;
    zona: string;
    status: string;
    marchamo1: string;
    ot: string;
    marchamo2: string;
    marchamo3: string;
    marchamo4: string;
    marchamo5: string;
    marchamo6: string;
    tpTarima: string;
    mj: string;
    viajes: string;
    detalles: [DetalleItem];
    reasignado: string;
}  

export interface camionStorage{
    nomUsuario: string;
    products: Array<DetalleItem>;
    camiones: Array<CamionItem>;
    actualizarCantidad: (product: DetalleItem, cantidad: number) => void;
    actualizarEstado: (product: DetalleItem) => void;
    loadCamiones: (userName:string) => Promise<void>;
    getDetallesPorGuia: (guia: string) => DetalleItem[]; // Cambiado aquí
    items: number;
    getTotalUnidades: (guia: string) => number
}

function obtenerEstructura(datos: InfoItemTarima[]) {
    let maestros = [];
    let detallesPorGuia: { [key: string]: DetalleItem[] } = {};

    datos.forEach((item: InfoItemTarima) => {
        const guia = item.GUIA;
        const cantidad = item.CANTIDAD < 1 
            ? item.CANTIDAD 
            : item.CANTIDAD;

        const detalleItem: DetalleItem = {
            id: `${item.GUIA}-${item.MATNR}`, // id único usando guia y material
            guia: item.GUIA,
            color: 'yellow',
            cantidad: cantidad,
            cantidadConfirmada: cantidad,
            codigoMaterial: parseInt(item.MATNR, 10),
            descripcion: item.MAKTX,
            status: item.STATUS_LINEA || "Pendiente",
            estado: item.STATUS_LINEA || "Pendiente",
            bahia: item.BAHIA,
            werks: item.WERKS
        };

        // Añadir el detalle en la lista correspondiente a la guía
        if (!detallesPorGuia[guia]) {
            detallesPorGuia[guia] = [];
        }
        detallesPorGuia[guia].push(detalleItem);
    });

    Object.keys(detallesPorGuia).forEach((guia, index) => {
        const item = datos.find((d) => d.GUIA === guia);
        if (item) {
            maestros.push({
                id: index + 1,
                color: 'yellow',
                werks: item.WERKS,
                lgnum: item.LGNUM,
                guia: item.GUIA,
                cam: item.CAMION,
                zona: item.ZONA,
                status: item.STATUS_TIQ,
                estado: item.STATUS_LINEA,
                reasignado: item.REASIGNADO ? item.REASIGNADO : '',
                marchamo1: '',
                marchamo2: '',
                marchamo3: '',
                marchamo4: '',
                marchamo5: '',
                marchamo6: '',
                tpTarima: '',
                mj: item.RUTA,
                viajes: item.VIAJE,
                responsable: item.ENAME,
                detalles: detallesPorGuia[guia] // Asociar detalles al maestro
            });
        }
    });

    return { maestros };
}


export const useTarimaStore = create<camionStorage>()((set, get)=>({
    nomUsuario: '',
    products: [],
    camiones:[],
    items:0,

    getTotalUnidades: (guia) => {
        const { camiones } = get();
        const camion = camiones.find((c) => c.guia === guia);        
        if (camion) {
            return camion.detalles.reduce((total, item) => total + item.cantidadConfirmada, 0);
        }
        return 0;
    },

    loadCamiones: async (userName:string) => {

        try {
            const response = await solicitaTarimas(userName);
            // console.log('Datos cargados:', response); // Verifica que obtienes datos
            set({ camiones: response });
            } catch (error) {
            console.error('Error cargando camiones:', error);
            }

        // const datos = await solicitaTarimas(userName); // obtiene los datos del Store
        // const estructura = obtenerEstructura(datos);
        // console.log('DATOS RECIBISO DEL JSON', estructura.maestros);
        // set({ camiones: estructura.maestros });
    },

    // Nueva función para obtener detalles de una guía específica
    getDetallesPorGuia: (guia: string) => {
        const { camiones } = get();
        const camion = camiones.find((c) => c.guia === guia);
        return camion ? camion.detalles : [];
    },

    actualizarCantidad: (product: DetalleItem, cantidad: number) => set((state) => {
        return {
            camiones: state.camiones.map((camion) => ({
                ...camion,
                detalles: camion.detalles.map((detalle) =>
                    detalle.codigoMaterial === product.codigoMaterial && detalle.bahia === product.bahia
                        ? { ...detalle, cantidadConfirmada: cantidad }
                        : detalle
                ),
            })),
        };
    }),

    actualizarEstado: (product: DetalleItem) => set((state) => {
        return {
            camiones: state.camiones.map((camion) => ({
                ...camion,
                detalles: camion.detalles.map((detalle) =>
                    detalle.codigoMaterial === product.codigoMaterial && detalle.bahia === product.bahia
                        ? { ...detalle, status: 'Aprobado' }
                        : detalle
                ),
            })),
        };
    }),

}));
