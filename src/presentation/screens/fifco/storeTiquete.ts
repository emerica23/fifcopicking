// store.js
import {create} from 'zustand';
import { solicitaTarimas } from '../../../actions/products/solicita-tarimas';
import { InfoItem, InfoItemTarima } from '../../../interfaces/appInterfaces';
import { solicitaGuias } from '../../../actions/products/solicita-guia';


  interface StoreTiqueteState {
    data: InfoItemTarima[];
    // data: InfoItem[];
    updateCantidadConfirmada: (camion: string, guia: string, bahia: number, codigoMaterial: string, cantidadConfirmada: number) => void;
    toggleItemSelected: (camion: string, guia: string, bahia: number, codigoMaterial: string) => void;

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
    updateCantidadConfirmada: (camion, guia, bahia, codigoMaterial, cantidadConfirmada) =>
      set((state) => ({
        data: state.data.map((item) =>
          item.CAMION === camion && item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
            ? { ...item, CANTIDADCONFIRMADA: cantidadConfirmada }
            : item
        ),
      })),
      toggleItemSelected: (camion, guia, bahia, codigoMaterial) =>
      set((state) => ({
        data: state.data.map((item) =>
          item.CAMION === camion && item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
            ? { ...item, isSelected: !item.isSelected} : item
        ),
      })),
  }));
