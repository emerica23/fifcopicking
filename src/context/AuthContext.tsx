import React, {createContext, useContext, useEffect, useReducer} from 'react';
import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';

import fifcoApi from '../api/fifcoApi';
import {LoginData, LoginResponse, Usuario} from '../interfaces/appInterfaces';
import {authReducer, AuthState} from './authReducer';
import { encode } from 'base-64';
import { useTiqueteStore } from '../store/tiquete-store';
import { USUARIO, CLAVE, RUTA } from '@env';


type AuthContextProps = {
  errorMessage: string;
  token: string | null;
  estado: string | null;
  user: Usuario | null;
  onLine: 'online' | 'offline';
  status: 'checking' | 'authenticated' | 'not-authenticated';
  signUp: (LoginResponse: LoginResponse) => void;
  signIn: (loginData: LoginData) => void;
  logOut: () => void;
  mante: () => void;
  removeError: () => void;
};

const authInitialState: AuthState = {
  status: 'checking',
  token: null,
  estado: null,
  user: null,
  errorMessage: '',
  onLine: 'offline',
};

export const AuthContext = createContext({} as AuthContextProps);

const actualizarDato = async (titulo, nuevosDatos) => {
  try {
    // Obtener los datos almacenados
    const datos = await AsyncStorage.getItem('rutas');
    if (datos !== null) {
      // Convertir los datos a un objeto JavaScript
      const datosJSON = JSON.parse(datos);
      // Buscar el objeto con el título deseado
      const indice = datosJSON.findIndex(item => item.title === titulo);
      if (indice !== -1) {
        // Actualizar el objeto con los nuevos datos
        datosJSON[indice] = { ...datosJSON[indice], ...nuevosDatos };
        // Guardar los datos actualizados en AsyncStorage
        await AsyncStorage.setItem('context', JSON.stringify(datosJSON));
        console.log('Dato actualizado correctamente.');
      } else {
        console.log('No se encontró ningún dato con ese título.');
      }
    }
  } catch (error) {
    console.log(error);
  }
};
export const AuthProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(authReducer, authInitialState);
  // const ruta = "https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_VALIDA_USUARIO_V2"

  useEffect(() => {
    console.log("USUARIO", USUARIO);
    console.log("RUTA", RUTA);
    checkToken();

  }, []);

  const checkToken = async () => {
    const token = await AsyncStorage.getItem('token');
    if (!token) return dispatch({type: 'notAuthenticated'});

    const resp = await fifcoApi
      .get('/auth')
      .then(res => res)
      .catch(err => {
        console.log(err);
      });

    console.log("RESPUESTA DEL API AUTH DE FIFCO", resp);
    if (resp.status !== 200) {
      return dispatch({type: 'notAuthenticated'});
    }

    dispatch({
      type: 'signUp',
      payload: {
        token: resp.data.token,
        user: resp.data.usuario,
        estado: resp.data.estado,
      },
    });
  };

  const signIn = async ({username, password}: LoginData) => {
    console.log("sigIn..........")
    try {
      // let rutas = await AsyncStorage.getItem('urlProduccion');
      let rutas = RUTA

      if (rutas !== null) {
        console.log('AsyncStorage context', rutas);
        let datosJson = JSON.parse(rutas);
        console.log(datosJson[0].title)
        await actualizarDato('ZWM_SOLICITA_GUIA_V2',  { url: 'nueva_url' });        
        // rutas = await AsyncStorage.getItem('urlProduccion');        
        console.log(rutas);
      }
    } catch (error) {
      console.log(error.message);
    }

    if (
      username.toLowerCase() === '4dm1n-f1fc0' &&
      password.toLowerCase() === '53gur1d4d-f1fc0'
    ) {
      console.log('Mantenimiento ....>');
      dispatch({
        type: 'mante',
        payload: {
          user: {username: username},
        },
      });

      // navigation.navigate('SettingsScren');
    } else {
      try{

        let data = JSON.stringify({
          "ZWM_VALIDA_USUARIO_V2_INPUT": {
            "Import": {
              "PI_CLAVE": password,
              "PI_USUARIO": username
            }
          }
        });
  
        let config = {
          method: 'post',
          maxBodyLength: Infinity,
          url: RUTA+'/ws_ZWM_VALIDA_USUARIO_V2',
          headers: { 
            'Content-Type': 'application/json', 
            'Authorization': `Basic ${encode(`${USUARIO}:${CLAVE}`)}`,
          },
          data : data
        };

        await axios.request(config)
        .then((response) => {
          console.log("Respuesta validacion usuario: ", JSON.stringify(response.data));
          const resultado = response.data["ZWM_VALIDA_USUARIO_V2_OUTPUT"];
          const data = {"token":"", "usuario":"", estado:""};
        
          if (resultado["Export"]["EX_ERROR_TXT"]==="Exito"){
            data.token = ""
            data.usuario = username
            data.estado = "autorizado"
            // console.log("Login Successfully", username);
          }else{
            console.log("Informacion incorrecta");
            dispatch({
              type: 'addError',
              payload: 'Información incorrecta',
            });
          }
          console.log("DATA LOGIN ", data);
          dispatch({
            type: 'signUp',
            payload: {token: data.token, user: {username:data.usuario}, estado: data.estado},
          });
          // await AsyncStorage.setItem('token', data.token);
        })
        .catch((error) => {
          console.log("AuthContext, Error validando el usuario: ", error);
        });
      } catch (error) {
        console.log("Error", error);
        dispatch({
          type: 'addError',
          payload: error.message || 'Información incorrecta',
        });
      }
    }
  }


  const signUp = () => {
    console.log('SIGNUP');
  };

  const mante = () => {
    console.log('MANTE');
  };

  const logOut = async () => {
    await AsyncStorage.removeItem('token');
    console.log("Llamando al LOGOUT");
    status: 'not-authenticated';
    dispatch({type: 'logout'});
  };

  const removeError = () => {
    dispatch({type: 'removeError'});
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signUp,
        signIn,
        logOut,
        mante,
        removeError,
      }}>
      {children}
    </AuthContext.Provider>
  );
};
