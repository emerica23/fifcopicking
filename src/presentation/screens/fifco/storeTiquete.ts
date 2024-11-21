// store.js
import {create} from 'zustand';
import { solicitaTarimas } from '../../../actions/products/solicita-tarimas';
import { InfoItem, InfoItemTarima } from '../../../interfaces/appInterfaces';
import { solicitaGuias } from '../../../actions/products/solicita-guia';


  interface StoreTiqueteState {
    data: InfoItemTarima[];
    // data: InfoItem[];
    updateCantidadConfirmada: (guia: string, bahia: number, codigoMaterial: string, cantidadConfirmada: number) => void;
    toggleItemSelected: (guia: string, bahia: number, codigoMaterial: string) => void;
    toggleItemRechazado: (guia: string, bahia: number, codigoMaterial: string) => void;
    setCausaRechazo: (guia: string, bahia: number, codigoMaterial: string, codigoCausaRechazo: string, causaRechazo: string) => void;
    // nuevos cambios
    setData: (data: InfoItemTarima[]) => void;
    // setData: (data: InfoItem[]) => void;
    fetchData: (userId: string) => Promise<void>;
  }


// Crear el store usando Zustand y TypeScript
export const useTiqueteStore = create<StoreTiqueteState>((set) => ({
    // data: initialData,
    data: [],
    setData: (data) => set({data}),
    fetchData: async(userId:string) => {
      try{
        // const response = await solicitaGuias(userId);
        const response = await solicitaTarimas(userId);
        const dataWithSelection = response.map((item: InfoItemTarima) => ({
          ...item,
          isSelected: false, // Inicializamos el campo como false para todos los items
        }));        
        set({ data: dataWithSelection });

      } catch (error) {
        console.log('Error fetching data:', error);
      }
    },
    updateCantidadConfirmada: (guia, bahia, codigoMaterial, cantidadConfirmada) =>
      set((state) => {
        // Log para depurar los parámetros y el estado actual
        // console.log("updateCantidadConfirmada called with:", {
        //   guia,
        //   bahia,
        //   codigoMaterial,
        //   cantidadConfirmada,
        // });
        // console.log("Current data:", state.data);
    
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
      set((state) => ({
        data: state.data.map((item) =>
          item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
            ? { ...item, isSelected: !item.isSelected} : item
        ),
      })),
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
