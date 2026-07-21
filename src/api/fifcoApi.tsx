import axios from 'axios';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {Alert} from 'react-native';

const usuario= AsyncStorage.getItem('usuarioSap');   
const clave = AsyncStorage.getItem('claveSap');   
const baseURL = AsyncStorage.getItem('urlProduccion')


const fifcoApi = axios.create({baseURL});

// const credentials = Buffer.from(`${usuario}:${clave}`).toString('base64');
const credentials = `${usuario}:${clave}`;

// Configurar la instancia de Axios con el encabezado de autorización
// fifcoApi.defaults.headers.common['Authorization'] = `Basic ${credentials}`;
fifcoApi.defaults.headers.common['Authorization'] = `Basic ${credentials}`;
fifcoApi.defaults.headers.common['Content-Type'] = 'application/json'; // Puedes ajustar según el tipo de contenido que estés enviando



// fifcoApi.interceptors.request.use(async config => {
//   try {
//     const tempPort = await AsyncStorage.getItem('basePort');
//     const tempIp = await AsyncStorage.getItem('baseIP');
//     if (tempPort != '' && tempIp != '') {
//       console.log(`http://${tempIp}:${tempPort}/api`);

//       config.baseURL = `http://${tempIp}:${tempPort}/api`;
//     } else {
//       Alert.alert(
//         'Error',
//         'No se ha configurado una direccion de conexión válida',
//       );
//     }
//   } catch (error) {
//     console.error(error);
//   }

//   return config;
// });

export default fifcoApi;
