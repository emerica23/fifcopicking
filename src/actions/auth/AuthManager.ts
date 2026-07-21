// Copyright (c) Microsoft.
// Licensed under the MIT license.

import AsyncStorage from '@react-native-async-storage/async-storage';
import {authorize, refresh, revoke, AuthConfiguration} from 'react-native-app-auth';
import {compareAsc, parseISO, sub} from 'date-fns';
import { CLIENTID, REDIRECTURL, AUTHORIZATIONENDPOINT, TOKENENDPOINT } from "@env";

import {AuthConfig} from './AuthConfig';


const config: AuthConfiguration = {  
  clientId: CLIENTID,
  redirectUrl: REDIRECTURL,
  scopes: AuthConfig.scopes,
  additionalParameters: {prompt: 'select_account'},
  serviceConfiguration: {
    authorizationEndpoint: AUTHORIZATIONENDPOINT,
    tokenEndpoint: TOKENENDPOINT,
  },
};


const defaultAuthState = {
  hasLoggedInOnce: false,
  provider: '',
  accessToken: '',
  accessTokenExpirationDate: '',
  refreshToken: '',
};
 

export class AuthManager {

  static signInAsync = async () => {
    console.log("CONFIGURATION", config);
    const result = await authorize(config);

    const setCurrentTime = () => {
      const now = Date.now(); // Hora actual en milisegundos
      return now;
    };

    const setTokenExpiration = () => {
      const now = Date.now(); // Hora actual en milisegundos
      const expirationTime = now + 1 * 60 * 60 * 1000; // Sumar 8 horas en milisegundos
      return expirationTime;
    };

    // TODO: Probar el menejo de sesiones para ver si vence cada hora
  
    // Store the access token, refresh token, and expiration time in storage
    // await AsyncStorage.setItem('userToken', result.accessToken);
    await AsyncStorage.setItem('token', result.accessToken);
    // await AsyncStorage.setItem('refreshToken', result.refreshToken);
    console.log("Brother son las ", new Date(setCurrentTime()).toLocaleString());
    console.log("Brother El ACCESSTOKEN EXPERIA EL",  new Date(setTokenExpiration()).toLocaleString());
    await AsyncStorage.setItem('expireTime', setTokenExpiration().toString());
    // await AsyncStorage.setItem('expireTime', result.accessTokenExpirationDate);
    return result;
  };

  static signOutAsync = async () => {
    // Clear storage
    // await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('token');
    // await AsyncStorage.removeItem('refreshToken');
    await AsyncStorage.removeItem('expireTime');
  };

  static getAccessTokenAsync = async () => {
    const expireTime = await AsyncStorage.getItem('expireTime');

    if (expireTime !== null) {
      // Get expiration time - 5 minutes
      // If it's <= 5 minutes before expiration, then refresh
      const expire = sub(parseISO(expireTime), {minutes: 5});
      const now = new Date();
      console.log("EXPIRE TOKEN", expire);
      if (compareAsc(now, expire) >= 0) {
        // Expired, refresh
        console.log('Sesion vencida');
        const token = await AsyncStorage.getItem('token') || '';
        console.log('Token actual', token);
        if (token === ''){
          await revoke(config, {
            tokenToRevoke: token,
            sendClientId: true,
          });
        }

        return {'token':null,'user':null};
      }

      // Not expired, just return saved access token
      const accessToken = await AsyncStorage.getItem('token');
      console.log('En caso de que no haya expirado el token', accessToken);
      return {'token':accessToken,'user':AsyncStorage.getItem('user')};
    }

    return null;
  };
}
