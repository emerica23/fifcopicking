import {create} from 'zustand';

export type estados= ()=>{
    estado: 'Rechazado' | 'Aprobado' | 'Pendiente';
}

interface TiqueteState{
    estadoActual: 'Rechazado' | 'Aprobado' | 'Pendiente';
    estadoNuevo: 'Rechazado' | 'Aprobado' | 'Pendiente';
    cantidad: number;
    lineasTiquete: [];
    codigoProducto: string;
    descripcionProducto: string;
    descripcionRechazo?:string;
    usuario: string;

    changeUsuario: (usuario:string)=> void;
    changeCantidad: (cantidad:number)=> void;
    changeLineasTiquete: (lineasTiquete:[]) => void;
    // actualizarEstado: (nuevoEstado:estados)=> void;
}

export const useTiqueteStore = create<TiqueteState>()((set, get)=> ({
    usuario: "",
    estadoActual: 'Pendiente',
    estadoNuevo: 'Aprobado',
    cantidad: 0,
    lineasTiquete: [],
    codigoProducto: "",
    descripcionProducto: "",
    descripcionRechazo: "",

    changeUsuario: (usuario:string) =>{
        console.log("Usuario actual cantidad", get());
        set({usuario});
    },

    changeCantidad: (cantidad:number) =>{
        console.log("Estado actual cantidad", get());
        set({cantidad});
    },

    changeLineasTiquete: (lineasTiquete:[]) =>{
        console.log("Estado actual lineas", get());
        set({lineasTiquete})
    }

    // actualizarEstado: (nuevoEstado:estados) =>{
    //     set({ estadoNuevo: nuevoEstado})
    // },

}))