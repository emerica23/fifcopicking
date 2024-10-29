import { create } from 'zustand';
// import { StorageAdapter } from '../../../config/adapters/storage-adapter';

  
interface DetalleItem {
    id: string;
    guia: string;
    color: string;
    cantidad: number;
    descripcion: string;
    estado: string;
    bahia: string;
    viaje: string;
    cantidadConfirmada: number;
    tipoTarima: string;
    zona:string;
  }
  
export interface camionStorage{
    products: Array<DetalleItem>;
    items: number;
    actualizarCantidad: (product: DetalleItem) => void;
    computed: {
        totalUnidades: number;
    }
}


export const useCamionStore = create<camionStorage>()((set, get)=>({
    products: [],
    items:101,
    actualizarCantidad: (product: DetalleItem) => set((state)=> {
        const hasProduct = state.products.find(p => p.id === product.id);
        if (hasProduct){
            return {
                products: state.products.map(p => {
                    if (p.id === product.id){
                        p.cantidadConfirmada = product.cantidad;
                        return {...p};
                    }
                    return p;
                }),
            };
        }else{
            return {
                products: [...state.products],
            };
        }
    }),
    computed: {
        get totalUnidades() {
            return get().items;
        },
    },

}));
