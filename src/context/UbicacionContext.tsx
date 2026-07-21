import React, {createContext, useEffect, useState} from 'react';
import fifcoApi from '../api/fifcoApi';
import {Ubicacion} from '../interfaces/appInterfaces';

type UbicacionContextProps = {
  // products: Producto[];
  ubicacion: Ubicacion;
  loadUbicacion: () => Promise<void>;
  loadUbicacionById: (codigoBarra: string) => Promise<Ubicacion>;
};

// export const ProductsContext = createContext({} as ProductsContextProps);
export const UbicacionContext = createContext({} as UbicacionContextProps);

export const UbicacionProvider = ({children}: any) => {
  console.log('UbicacionContext.tsx');
  // const [products, setProducts] = useState<Producto[]>([]);
  const [ubicacion, setUbicacion] = useState<Ubicacion>();
  const [ubicacionState, dispatch] = useReducer(
    ubicacionReducer,
    ubicacionInitialState,
  );

  useEffect(() => {
    loadUbicacion();
  }, []);

  const loadUbicacion = () => {
    const resp = fifcoApi.get<ProductsResponse>('/productos?limite=50');
    // setProducts([...products, ...resp.data.productos]);
    setUbicacion(...resp.data.ubicacion);
  };

  const loadUbicacionById = async (codigoBarra: string) => {
    throw new Error('Not Implemented');
  };

  return (
    <UbicacionContext.Provider
      value={{
        ubicacion,
        loadUbicacion,
        loadUbicacionById,
      }}>
      {children}
    </UbicacionContext.Provider>
  );
};
