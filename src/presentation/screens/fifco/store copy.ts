// store.js
import {create} from 'zustand';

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
    data: Item[];
    updateCantidadConfirmada: (guia: string, bahia: string, matnr: string, cantidadConfirmada: number) => void;
  }

// Estructura inicial de los datos del JSON
const initialData = [
  {
    GUIA: "840606525",
    BAHIA: "1",
    MATNR: "000000000000000079",
    MAKTX: "VASOS",
    ZONA: "CMT",
    PERNR: "00005339",
    CANTIDAD: 9.0,
    CANTIDADCONFIRMADA: 9.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "10",
    MATNR: "000000000000183057",
    MAKTX: "TTECERMYB2.5PSMT4P",
    ZONA: "CMT",
    PERNR: "00005339",
    CANTIDAD: 60.0,
    CANTIDADCONFIRMADA: 60.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "10",
    MATNR: "000000000000023179",
    MAKTX: "LATAIMPERIAL350ML",
    ZONA: "CMT",
    PERNR: "00005339",
    CANTIDAD: 54.0,
    CANTIDADCONFIRMADA: 54.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "11",
    MATNR: "000000000000183057",
    MAKTX: "TTECERMYB2.5PSMT4P",
    ZONA: "CMT",
    PERNR: "00005339",
    CANTIDAD: 42.0,
    CANTIDADCONFIRMADA: 42.0,
  },
  {
    GUIA: "840606526",
    BAHIA: "11",
    MATNR: "000000000000023179",
    MAKTX: "LATAIMPERIAL350ML",
    ZONA: "CMT",
    PERNR: "00005339",
    CANTIDAD: 12.0,
    CANTIDADCONFIRMADA: 12.0,
  },
];

// Crear el store usando Zustand y TypeScript
export const useStore = create<StoreState>((set) => ({
    data: initialData,
    updateCantidadConfirmada: (guia, bahia, matnr, cantidadConfirmada) =>
      set((state) => ({
        data: state.data.map((item) =>
          item.GUIA === guia && item.BAHIA === bahia && item.MATNR === matnr
            ? { ...item, CANTIDADCONFIRMADA: cantidadConfirmada }
            : item
        ),
      })),
  }));