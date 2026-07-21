

import { STAGE, 
    API_URL as PROD_URL, 
    API_URL_ANDROID,
    USUARIO,
    CLAVE
 } from '@env';
 
import axios from "axios";
import { Platform } from "react-native";


export const API_URL = 
    (STAGE === 'prod')
        ? PROD_URL
        : Platform.OS === 'android'
            ? API_URL_ANDROID
            : API_URL_ANDROID;


// const credentials = `${USUARIO}:${CLAVE}`;
const informaticaApi = axios.create({ baseURL: API_URL });

// informaticaApi.defaults.headers.common.Authorization = `Basic ${credentials}`;
// informaticaApi.defaults.headers.common['Content-Type'] = 'application/json'; // Puedes ajustar según el tipo de contenido que estés enviando

// console.log('informaticaApi',informaticaApi.toString);
export {
    informaticaApi,
}