// store.js
import {create} from 'zustand';
import { solicitaTarimasCb } from '../../../actions/products/solicita-tarimas';
import { InfoItemTarima } from '../../../interfaces/appInterfaces';


  interface StoreTarimaCbState {
    data: InfoItemTarima[];
    mensaje: string;
    updateCantidadConfirmada: (guia: string, bahia: number, codigoMaterial: string, cantidadConfirmada: number) => void;
    toggleItemSelected: (guia: string, bahia: number, codigoMaterial: string) => void;
    toggleItemRechazado: (guia: string, bahia: number, codigoMaterial: string) => void;
    setCausaRechazo: (guia: string, bahia: number, codigoMaterial: string, codigoCausaRechazo: string, causaRechazo: string) => void;
    // nuevos cambios
    setData: (data: InfoItemTarima[]) => void;
    fetchData: (userId: string, tanum: string) => Promise<{mensaje: string, data:InfoItemTarima[]}>;
    // fetchData: (userId: string, tanum: string) => Promise<void>;
  }


// Crear el store usando Zustand y TypeScript
export const useTarimaCbStore = create<StoreTarimaCbState>((set) => ({
  // data: initialData,
  data: [],
  mensaje:'',
  setData: (data) => set({data}),
  fetchData: async (userId: string, tanum: string) => {
    try {
      // OJO ESTO ES TEMPORAL MIENTRAS RESUELVO LO DEL ELIMINAR EL ITEM PROCESADO
      const { mensaje, data } = await solicitaTarimasCb(userId, tanum); // NO BORRAR
      
      const dataWithSelection = data.map((item: InfoItemTarima) => ({ 
        ...item, 
        isSelected: false, 
      }));
      // set({mensaje: mensaje, data: dataWithSelection});
      set({data: dataWithSelection});
      return {mensaje, data: dataWithSelection};
    } catch (error) {
      console.log('Error en fetchData:', error);
      // set({ mensaje: 'Error al obtener los datos.', data: [] });        
      set({data: []});
      return {mensaje:'vacio', data:[]};
    }
  },
  updateCantidadConfirmada: (guia, bahia, codigoMaterial, cantidadConfirmada) =>
    set((state) => {
      // Actualización del estado
      const updatedData = state.data.map((item) =>
        item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, CANTIDADCONFIRMADA: cantidadConfirmada }
          : item
      );
  
      // Log para depurar los datos actualizados
      console.log("Updated data:", updatedData);
  
      return { data: updatedData };
    }),

  toggleItemSelected: (guia, bahia, codigoMaterial) =>
    set((state) => {
      console.log(guia, bahia, codigoMaterial);
      console.log("Current data:", state.data);
      const toggleData = state.data.map((item) =>
        item.OT === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, isSelected: !item.isSelected }
          : item
      );
      console.log("toggleData:", toggleData);
      return { data: toggleData };
    }),
  toggleItemRechazado: (guia, bahia, codigoMaterial) =>
    set((state) => {
      console.log(guia, bahia, codigoMaterial);
      // const updatedData = state.data.map((item) =>
      //   item.OT === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
      //     ? { ...item, isRechazada: !item.isRechazada} 
      //     : item
      // );      
      // console.log("Updated data:", updatedData);
      // return { data: updatedData };

      const toggleData = state.data.map((item) =>
        item.OT === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, isSelected: !item.isSelected }
          : item
      );
      console.log("toggleData:", toggleData);
      return { data: toggleData };
    }),
  setCausaRechazo: (guia, bahia, codigoMaterial, codigoCausaRechazo, causaRechazo) =>
    set((state) => {
      // console.log("setCausaRechazo called with:", {
      //   guia,
      //   bahia,
      //   codigoMaterial,
      //   causaRechazo,
      // });

      console.log("Current data:", state.data);

      const updatedData = state.data.map((item) =>
        item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, CAUSARECHAZO: causaRechazo, CODIGOCAUSARECHAZO: codigoCausaRechazo }
          : item
      );
      // Log para depurar los datos actualizados
      console.log("Updated data:", updatedData);

      return { data: updatedData };
    }),  
  }));
