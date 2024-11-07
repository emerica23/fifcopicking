import { create } from 'zustand';
import { solicitaTarimas } from '../../../actions/products/solicita-tarimas';
import { InfoItemTarima } from '../../../interfaces/appInterfaces';
// import { StorageAdapter } from '../../../config/adapters/storage-adapter';


//TODO: FALTA DE TERMINAR DE HACER TODOS LOS CAMBIOS EN EL STORE
interface TarimaItem{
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
}  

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

export interface camionStorage{
    nomUsuario: string;
    products: Array<DetalleItem>;
    camiones: Array<TarimaItem>;
    actualizarCantidad: (product: DetalleItem, cantidad: number) => void;
    actualizarEstado: (product: DetalleItem) => void;
    loadProducts: (userName:string) => Promise<void>;
    items: number;
    getTotalUnidades: (guia: string) => number
}

function obtenerEstructura(datos: InfoItemTarima[]){
    // Creamos un objeto para almacenar los datos maestros y detalles
    
    let detalle = [];
    let maestro = [];
    let indice = 1;
    let indiceDetalle = 1;
    let guia = '';

    datos.forEach((item: InfoItemTarima) => {
      if (guia !== item.GUIA) {
        maestro.push(
        {
          id: indice,
          color: 'yellow',
          werks: item.WERKS,
          lgnum: item.LGNUM,
          guia: item.GUIA,
          cam: item.CAMION,
          zona: item.ZONA,
          status: item.STATUS_GUIA,
          marchamo1: '',
          ot: item.OT,
          marchamo2: '',
          marchamo3: '',
          marchamo4: '',
          marchamo5: '',
          marchamo6: '',
          tpTarima: item.TIPO_TARIMA,
          mj: item.RUTA,
          // responsable: item.SNAME,
          viajes: item.VIAJE,
        });
        guia = item.GUIA;
        indice += 1;
        
      }
      let cantidad = 0;
      if (parseInt(item.CANTIDAD,10)<1){
        cantidad = parseInt(item.CANTIDAD,10)*100;
      }else{
        cantidad = parseInt(item.CANTIDAD,10);
      }
      detalle.push({
        id:indiceDetalle,
        guia: item.GUIA,
        color: 'yellow',
        cantidad: cantidad,
        cantidadConfirmada: cantidad,
        codigoMaterial: parseInt(item.MATNR,10),
        descripcion: item.MAKTX,
        status: (item.STATUS_LINEA != null ? item.STATUS_LINEA !=  null : "Pendiente"),
        bahia: item.BAHIA,
        werks: item.WERKS,
        zona: item.ZONA,
      });
      indiceDetalle += 1;

  });
  return {"maestro":maestro,"detalle":detalle};

  }


export const useCamionStore = create<camionStorage>()((set, get)=>({
    nomUsuario: '',
    products: [],
    camiones:[],
    items:0,

    getTotalUnidades: (guia) => {
        const { products } = get();
        const productosFiltrados = products.filter(item => item.guia === guia);
        return productosFiltrados.reduce((total, item) => total + item.cantidadConfirmada, 0);
    },    

    loadProducts: async (userName) =>{
        const datos = await solicitaGuias(userName);
        const estructura = obtenerEstructura(datos);
        const cantItems = estructura['detalle'].length;
        const cantCamiones = estructura['maestro'].length;
        set({ camiones: estructura["maestro"]});
        set({ products: estructura["detalle"]});
    },
    actualizarCantidad: (product: DetalleItem, cantidad: number) => set((state)=> {
        product.cantidadConfirmada = cantidad;
        return {
            products: state.products.map(p => {
                if (p.codigoMaterial === product.codigoMaterial && p.bahia === product.bahia) { // Coincidencia por 'codigoMaterial'
                    return {
                        ...p,
                        cantidadConfirmada: cantidad, // Copia inmutable
                    };
                }
                return p; // Devolver otros productos sin cambios
            }),
        };
    }),

    actualizarEstado: (product: DetalleItem) => set((state)=> {
        product.status = 'Aprobado';
        return {
            products: state.products.map(p => {
                if (p.codigoMaterial === product.codigoMaterial && p.bahia === product.bahia) { // Coincidencia por 'codigoMaterial'
                        p.status = 'Aprobado';
                    return {...p};
                }
                return p;
            }),
        };
    }),

}));
