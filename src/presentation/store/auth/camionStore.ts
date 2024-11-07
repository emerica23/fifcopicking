import { create } from 'zustand';
import { solicitaGuias } from '../../../actions/products/solicita-guia';
import { InfoItem, ITiquete } from '../../../interfaces/appInterfaces';
// import { StorageAdapter } from '../../../config/adapters/storage-adapter';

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
    camiones: Array<CamionItem>;
    actualizarCantidad: (product: DetalleItem, cantidad: number) => void;
    actualizarEstado: (product: DetalleItem) => void;
    loadProducts: (userName:string) => Promise<void>;
    // computed: {
    //     totalUnidades: number;
    // }
    items: number;
    getTotalUnidades: (guia: string) => number
}

function obtenerEstructura(datos: InfoItem[]){
    // Creamos un objeto para almacenar los datos maestros y detalles
    
    let detalle = [];
    let maestro = [];
    let indice = 1;
    let indiceDetalle = 1;
    let guia = '';

    datos.forEach((item: InfoItem) => {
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
        console.log('*** CANTIDAD DE CAMIONES', cantCamiones);
        set({ products: estructura["detalle"]});
        console.log('*** CANTIDAD DE LINEAS', cantItems);
    },
    actualizarCantidad: (product: DetalleItem, cantidad: number) => set((state)=> {
        // console.log("************ Producto recibido en el Store", product);
        // product.cantidadConfirmada = cantidad;
        // console.log("************ Producto actualizado en el Store", product);

        product.cantidadConfirmada = cantidad;
        return {
            products: state.products.map(p => {
                if (p.codigoMaterial === product.codigoMaterial && p.bahia === product.bahia) { // Coincidencia por 'codigoMaterial'
                    console.log("Producto actualizado", {...p, cantidadConfirmada: product.cantidadConfirmada });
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
        // const hasProduct = state.products.find(p => p.codigoMaterial === product.codigoMaterial);
        // if (hasProduct){
        product.status = 'Aprobado';
        console.log("Producto actualizado", product);

        return {
            products: state.products.map(p => {
                if (p.codigoMaterial === product.codigoMaterial){
                    p.status = 'Aprobado';
                    return {...p};
                }
                return p;
            }),
        };
        // }else{
        //     return {
        //         products: [...state.products],
        //     };
        // }
    }),

    // computed: {
    //     get totalUnidades() {
    //         return get().items;
    //     },
    // }
}));
