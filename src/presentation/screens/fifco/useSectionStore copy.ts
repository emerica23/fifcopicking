// useSectionStore.ts
import {create} from 'zustand';

type Item = {
    id: string;
    bahia: string;
    guia: string;
    codigo: number;
    descripcion: string;
    cantidad: number;
    checked: boolean;
    pernr: string;
    werks: string;
  };
  
  type Section = {
    BAHIA: string;
    data: Item[];
    totalCantidad: number;
  };
  
  type SectionStore = {
    sections: Section[];
    toggleCheckbox: (bahia: string, itemId: string) => void;
    updateCantidad: (bahia: string, itemId: string, cantidad: number) => void;
    loadSections: (data: any) => void;
  };
  
  export const useSectionStore = create<SectionStore>((set) => ({
    sections: [],
    
    loadSections: (data) => {
      console.log('DATOS ITEM', data);
      const sectionsData: Section[] = data.reduce((acc: Section[], item: any) => {        
        const bahia = item.BAHIA;
        const sectionIndex = acc.findIndex((section) => section.BAHIA === bahia);
  
        const itemData: Item = {
          id: `${item.BAHIA}-${parseInt(item.MATNR,10)}`,
          bahia: item.BAHIA,
          guia: item.GUIA,
          pernr: item.PERNR,
          werks: item.WERKS,
          codigo: parseInt(item.MATNR,10),
          descripcion: item.MAKTX,
          cantidad: parseInt(item.CANTIDAD,10),
          checked: false,
        };
  
        if (sectionIndex >= 0) {
          acc[sectionIndex].data.push(itemData);
          acc[sectionIndex].totalCantidad += parseInt(item.CANTIDAD,10);
        } else {
          acc.push({
            BAHIA: bahia,
            data: [itemData],
            totalCantidad: parseInt(item.CANTIDAD,10),
          });
        }
        return acc;
      }, []);
  
      set({ sections: sectionsData });
    },
    
    toggleCheckbox: (bahia, itemId) => {
      set((state) => ({
        sections: state.sections.map((section) =>
          section.BAHIA === bahia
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
  
    updateCantidad: (bahia, itemId, cantidad) => {
      set((state) => ({
        sections: state.sections.map((section) =>
          section.BAHIA === bahia
            ? {
                ...section,
                data: section.data.map((item) =>
                  item.id === itemId ? { ...item, cantidad } : item
                ),
                totalCantidad: section.data.reduce(
                  (total, item) => total + (item.id === itemId ? cantidad : item.cantidad),
                  0
                ),
              }
            : section
        ),
      }));
    },
  }));