import { create } from 'zustand';
import { solicitaTarimasCbPendientes, solicitaTarimasCb } from '../../../actions/products/solicita-tarimas';
import { InfoItemTarima } from '../../../interfaces/appInterfaces';

interface StoreTiquetesPendientesState {
  data: InfoItemTarima[];
  loading: boolean;
  error: string | null;
  setData: (data: InfoItemTarima[]) => void;
  fetchData: (userId: string, guia?: string) => Promise<{ mensaje: string; data: InfoItemTarima[] }>;
  updateCantidadConfirmada: (guia: string, bahia: number, codigoMaterial: string, cantidadConfirmada: number) => void;
  toggleItemSelected: (guia: string, bahia: number, codigoMaterial: string) => void;
  toggleItemRechazado: (guia: string, bahia: number, codigoMaterial: string) => void;
  setCausaRechazo: (guia: string, bahia: number, codigoMaterial: string, codigoCausaRechazo: string, causaRechazo: string) => void;
}

export const useTiqueteCbPendientesStore = create<StoreTiquetesPendientesState>((set) => ({
  data: [],
  loading: false,
  error: null,

  setData: (data) => set({ data }),

  fetchData: async (userId: string, guia?: string) => {
    set({ loading: true, error: null });
    try {
      let response: InfoItemTarima[] = [];
      let mensaje = '';

      if (guia) {
        console.log("Buscando por guía:", guia);
        const result = await solicitaTarimasCb(userId, guia);
        console.log("Respuesta por guía:", result.mensaje, result.data);
        mensaje = result.data.length === 0 ? 'No se encontraron datos.' : '';
        response = result.data;
      } else {
        response = await solicitaTarimasCbPendientes(userId);
        mensaje = response.length === 0 ? 'No hay tiquetes pendientes.' : '';
      }

      const dataWithSelection = response.map((item) => ({
        ...item,
        isSelected: false,
      }));

      set({ data: dataWithSelection, loading: false });
      return { mensaje, data: dataWithSelection };
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Error desconocido';
      set({ error: msg, loading: false });
      return { mensaje: msg, data: [] };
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

  toggleItemSelected: (guia, bahia, codigoMaterial) =>
    set((state) => ({
      data: state.data.map((item) =>
        item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, isSelected: !item.isSelected }
          : item
      ),
    })),

  toggleItemRechazado: (guia, bahia, codigoMaterial) =>
    set((state) => ({
      data: state.data.map((item) =>
        item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, isRechazada: !item.isRechazada }
          : item
      ),
    })),

  setCausaRechazo: (guia, bahia, codigoMaterial, codigoCausaRechazo, causaRechazo) =>
    set((state) => ({
      data: state.data.map((item) =>
        item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial
          ? { ...item, CAUSARECHAZO: causaRechazo, CODIGOCAUSARECHAZO: codigoCausaRechazo }
          : item
      ),
    })),
}));
