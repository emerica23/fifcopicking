// store.js
import {create} from 'zustand';
import { solicitaTarimas } from '../../../actions/products/solicita-tarimas';
import { InfoItem, InfoItemTarima } from '../../../interfaces/appInterfaces';
import { solicitaGuias } from '../../../actions/products/solicita-guia';

// Definir tipos para los datos
type ItemGuia = {
  id: string;
  bahia: string;
  guia: string;
  codigoMaterial: number;
  descripcion: string;
  cantidad: number;
  cantidadConfirmada: number;
  color: string;
  checked: boolean;
  // pernr: string;
  werks: string;
  status: string;
};


// Definir tipos para los datos
interface Item {
    GUIA: string;
    BAHIA: string;
    MATNR: string;
    MAKTX: string;
    ZONA: string;
    PERNR: string;
    CANTIDAD: number;
    CANTIDADCONFIRMADA: number;
  }

  interface StoreState {
    // data: InfoItemTarima[];
    data: InfoItem[];
    updateCantidadConfirmada: (guia: string, bahia: number, codigoMaterial: string, cantidadConfirmada: number) => void;

    // nuevos cambios
    // setData: (data: InfoItemTarima[]) => void;
    setData: (data: InfoItem[]) => void;
    fetchData: (userId: string) => Promise<void>;
  }

// Estructura inicial de los datos del JSON
const initialData = [
  {
    GUIA: "840606525",
    BAHIA: "1",
    MATNR: "000000000000000079",
    MAKTX: "VASOS",
    ZONA: "CMT",
    PERNR: "00000769",
    CANTIDAD: 9.0,
    CANTIDADCONFIRMADA: 9.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "10",
    MATNR: "000000000000183057",
    MAKTX: "TTECERMYB2.5PSMT4P",
    ZONA: "CMT",
    PERNR: "00000769",
    CANTIDAD: 60.0,
    CANTIDADCONFIRMADA: 60.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "10",
    MATNR: "000000000000023179",
    MAKTX: "LATAIMPERIAL350ML",
    ZONA: "CMT",
    PERNR: "00000769",
    CANTIDAD: 54.0,
    CANTIDADCONFIRMADA: 54.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "11",
    MATNR: "000000000000183057",
    MAKTX: "TTECERMYB2.5PSMT4P",
    ZONA: "CMT",
    PERNR: "00000769",
    CANTIDAD: 42.0,
    CANTIDADCONFIRMADA: 42.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "11",
    MATNR: "000000000000023179",
    MAKTX: "LATAIMPERIAL350ML",
    ZONA: "CMT",
    PERNR: "00000769",
    CANTIDAD: 12.0,
    CANTIDADCONFIRMADA: 12.0,
  },
];

// Crear el store usando Zustand y TypeScript
export const useStore = create<StoreState>((set) => ({
    // data: initialData,
    data: [],
    setData: (data) => set({data}),
    fetchData: async(userId:string) => {
      try{
        // const response = await solicitaTarimas('00000769');
        const response = await solicitaGuias(userId);
        set({ data: response });

      } catch (error) {
        console.log('Error fetching data:', error);
      }

    },
    updateCantidadConfirmada: (guia, bahia, codigoMaterial, cantidadConfirmada) =>
      set((state) => ({
        data: state.data.map((item) =>
          item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
            ? { ...item, CANTIDADCONFIRMADA: cantidadConfirmada }
            : item
        ),
      })),
  }));