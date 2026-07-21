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

        console.log('Datos antes del cambio:', mensaje, data);

        const datos = data.map(item => ({ ...item, isSelected: false }));
        set({mensaje: mensaje, data: datos});
        console.log('Datos y mensaje:', mensaje, datos);

        //return {mensaje,data};
        // return {mensaje, data: data.map(item => ({ ...item, isSelected: false }))};
        return {mensaje, data: datos};
      } catch (error) {
        console.log('Error en fetchData:', error);
        set({ mensaje: 'Error al obtener los datos.', data: [] });        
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
        const updatedData = state.data.map((item) => {
          console.log("Item seleccionado ", item.isSelected);
          if (item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial){
            return { ...item, isSelected: true };
          }
          return item;
        });
        console.log('Datos actualizados después de toggleItemSelected:', updatedData);
        return { data: updatedData };
      }),

      toggleItemRechazado: (guia, bahia, codigoMaterial) =>
        set((state) => {
          console.log(guia, bahia, codigoMaterial);
          const updatedData = state.data.map((item) =>
            item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
              ? { ...item, isRechazada: !item.isRechazada} 
              : item
          );
          console.log("Updated data:", updatedData);
          return { data: updatedData };
        }),
      setCausaRechazo: (guia, bahia, codigoMaterial, codigoCausaRechazo, causaRechazo) =>
        set((state) => {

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
