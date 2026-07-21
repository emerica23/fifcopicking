// useSectionStore.ts
import {create} from 'zustand';

type Item = {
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
    reasignado: string;
    werks: string;
    status: string;
  };
  
  type Section = {
    bahia: string;
    data: Item[];
    totalCantidad: number;
  };
  
  type SectionStore = {
    sections: Section[];
    totalCantidadConfirmada: number;
    toggleCheckbox: (bahia: string, itemId: string) => void;
    updateCantidad: (bahia: string, itemId: string, cantidadConfirmada: number) => void;
    loadSections: (data: any) => void;
    calculateTotalCantidadConfirmada: () => void;
  };
  
  export const useSectionStore = create<SectionStore>((set, get) => ({
    sections: [],

    totalCantidadConfirmada: 0,

    loadSections: (data) => {
      console.log('DATOS ITEM', data);
      const sectionsData: Section[] = data.reduce((acc: Section[], item: any) => {        
        const bahia = item.bahia;
        const sectionIndex = acc.findIndex((section) => section.bahia === bahia);
  
        const itemData: Item = {
          id: `${item.bahia}-${parseInt(item.codigoMaterial,10)}`,
          bahia: item.bahia,
          guia: item.guia,
          // pernr: item.pernr,
          werks: item.werks,
          codigoMaterial: parseInt(item.codigoMaterial,10),
          descripcion: item.descripcion,
          cantidad: item.cantidad,
          cantidadConfirmada: item.cantidad,
          checked: false,
          color:item.color,
          status:item.status,
          reasignado:item.reasignado,
        };
  
        if (sectionIndex >= 0) {
          acc[sectionIndex].data.push(itemData);
          acc[sectionIndex].totalCantidad += item.cantidadConfirmada;
        } else {
          acc.push({
            bahia: bahia,
            data: [itemData],
            totalCantidad: item.cantidadConfirmada,
          });
        }
        return acc;
      }, []);
  
      set({ sections: sectionsData });
      get().calculateTotalCantidadConfirmada(); // Calcular el total inicial
    },
    
    toggleCheckbox: (bahia, itemId) => {
      set((state) => ({
        sections: state.sections.map((section) =>
          section.bahia === bahia
            ? {
                ...section,
                data: section.data.map((item) =>
                  item.id === itemId ? { ...item, checked: !item.checked } : item
                ),
              }
            : section
        ),
      }));
    },
  
    updateCantidad: (bahia, itemId, cantidadConfirmada) => {      
      set((state) => ({
        sections: state.sections.map((section) =>
          section.bahia === bahia
            ? {
                ...section,
                data: section.data.map((item) =>
                  item.id === itemId ? { ...item, cantidadConfirmada } : item
                ),
                totalCantidad: section.data.reduce(
                  (total, item) => total + (item.id === itemId ? cantidadConfirmada : item.cantidadConfirmada),
                  0
                ),
              }
            : section
        ),
      }));
      get().calculateTotalCantidadConfirmada(); // Recalcula el total
    },

    calculateTotalCantidadConfirmada: () => {
      const total = get().sections.reduce((sum, section) => {
        return sum + section.data.reduce((sectionSum, item) => sectionSum + (item.cantidadConfirmada || 0), 0);
      }, 0);
      set({ totalCantidadConfirmada: total });
    }    
  }));