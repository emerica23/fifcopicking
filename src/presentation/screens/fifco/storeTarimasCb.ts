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

        // const mensaje = '';
        // const data =[
        //   {"BAHIA": 3, "CAMION": "778", "CANTIDAD": 10, "CANTIDADCONFIRMADA": 10, "CAUSARECHAZO": "", "CODIGOCAUSARECHAZO": "", "DESCRIPCION": "ALIMENTOS", "ENAME": "GERMAN BARRANTES CARVAJAL", "FECHA_IMPRESION": "2024-12-05Z", "GUIA": "822406260", "HORA_IMPRESION": "09:20:44Z", "IDAREA": "ZI01", "LGNUM": "A01", "MAKTX": "KSALMARINTOSCC425G", "MANDT": "700", "MATNR": "000000000000187619", "PERNR": "00000769", "RUTA": "224", "STATUS_LINEA": null, "STATUS_TIQ": "1", "VIAJE": "5", "WERKS": "CD01", "ZONA": "ALJ"}, 
        //   {"BAHIA": 3, "CAMION": "778", "CANTIDAD": 8.04, "CANTIDADCONFIRMADA": 8, "CAUSARECHAZO": "", "CODIGOCAUSARECHAZO": "", "DESCRIPCION": "ALIMENTOS", "ENAME": "GERMAN BARRANTES CARVAJAL", "FECHA_IMPRESION": "2024-12-05Z", "GUIA": "822406260", "HORA_IMPRESION": "09:20:44Z", "IDAREA": "ZI01", "LGNUM": "A01", "MAKTX": "TROPTELI250MLPETCI", "MANDT": "700", "MATNR": "000000000000180736", "PERNR": "00000769", "RUTA": "224", "STATUS_LINEA": null, "STATUS_TIQ": "1", "VIAJE": "5", "WERKS": "CD01", "ZONA": "ALJ"}, 
        //   {"BAHIA": 3, "CAMION": "778", "CANTIDAD": 5.06, "CANTIDADCONFIRMADA": 5, "CAUSARECHAZO": "", "CODIGOCAUSARECHAZO": "", "DESCRIPCION": "ALIMENTOS", "ENAME": "GERMAN BARRANTES CARVAJAL", "FECHA_IMPRESION": "2024-12-05Z", "GUIA": "822406260", "HORA_IMPRESION": "09:20:44Z", "IDAREA": "ZI01", "LGNUM": "A01", "MAKTX": "KERNKETCH14ZDP18U", "MANDT": "700", "MATNR": "000000000000150992", "PERNR": "00000769", "RUTA": "224", "STATUS_LINEA": null, "STATUS_TIQ": "1", "VIAJE": "5", "WERKS": "CD01", "ZONA": "ALJ"}
        //   ];
        console.log('Datos antes del cambio:', mensaje, data);

        set({mensaje: mensaje, data: data.map(item => ({ ...item, isSelected: false })) });
        console.log('Datos y mensaje:', mensaje, data);

        //return {mensaje,data};
        return {mensaje, data: data.map(item => ({ ...item, isSelected: false }))};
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
          if (item.GUIA === guia && item.BAHIA === bahia && item.MATNR === codigoMaterial){
            return { ...item, isSelected: !item.isSelected };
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
