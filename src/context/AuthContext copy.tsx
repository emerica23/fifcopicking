import React, {createContext, useContext, useEffect, useReducer} from 'react';
import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';

import fifcoApi from '../api/fifcoApi';
import {LoginData, LoginResponse, Usuario} from '../interfaces/appInterfaces';
import {authReducer, AuthState} from './authReducer';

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

export const AuthProvider = ({children}: any) => {
  const [state, dispatch] = useReducer(authReducer, authInitialState);

  useEffect(() => {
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

    // Datos quemados para probar las demas pantallas
    resp.status = 200;
    resp.data.token = ""
    resp.data.usuario = "giovanni"
    resp.data.estado = "autorizado"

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
    if (
      username.toLowerCase() === 'mante' &&
      password.toLowerCase() === 'admin'
    ) {
      console.log('Mantenimiento ....>');
      dispatch({
        type: 'mante',
        payload: {
          user: {username: username, password: password},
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
          url: 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_VALIDA_USUARIO_V2',
          headers: { 
            'Content-Type': 'application/json', 
            'Authorization': 'Basic ZmlmY29vbmVkZXY6WWsxMzN5cjQxeFhe'
          },
          data : data
        };
              
        axios.request(config)
        .then((response) => {
          console.log(JSON.stringify(response.data));
        })
        .catch((error) => {
          console.log(error);
        });
      } catch (error) {
        dispatch({
          type: 'addError',
          payload: error.message || 'Información incorrecta',
        });
    // } catch (error) {
    //   dispatch({
    //     type: 'addError',
    //     payload: error.message || 'Información incorrecta',
    //   });
    // }
          
    //       const response = await fifcoApi.post<LoginResponse>(
    //         '/ws_ZWM_VALIDA_USUARIO_V2',
    //         {
    //           "Import":{
    //           "PI_CLAVE":password,
    //           "PI_USUARIO":username
    //           }
    //         }        
    //       );

    //       if (response && response.data){
    //         const { data } = response;
    //         data.token = ""
    //         data.usuario = username
    //         data.estado = "autorizado"
  
    //         dispatch({
    //           type: 'signUp',
    //           payload: {token: data.token, user: data.usuario, estado: data.estado},
    //         });
    //         await AsyncStorage.setItem('token', data.token);
    //       }else{
    //         // Manejar el caso en que no se recibe la respuesta esperada
    //         console.error('La respuesta del servidor no tiene datos válidos');          
    //       }
    //     } catch (error){
    //       console.error('Error al realizar la solicitud:', error.message);
    //     }
    //   }
    // } catch (error) {
    //   dispatch({
    //     type: 'addError',
    //     payload: error.message || 'Información incorrecta',
    //   });
    // }

  const signUp = () => {
    console.log('SIGNUP');
  };

  const mante = () => {
    console.log('MANTE');
  };

  const logOut = async () => {
    await AsyncStorage.removeItem('token');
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
