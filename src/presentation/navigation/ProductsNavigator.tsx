import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {ProductScreen} from '../screens/ProductScreen';
// import {ProductsScreen} from '../screens/ProductsScreen';
// import {SearchScreen} from '../screens/SearchScreen';
// import {LogoutScreen} from '../screens/LogoutScreen';
import {LoginScreen} from '../screens/LoginScreen';

import {Ubicacion} from '../interfaces/appInterfaces';
import { ChequeoTiquetesScreen } from '../screens/ChequeoTiquetesScreen';
import { DetalleTiqueteScreen } from '../screens/fifco/DetalleTiqueteScreen';
import { DetalleTiqueteCamionScreen } from '../screens/fifco/DetalleTiqueteCamionScreen';

export type ProductsStackParams = {
  ProductsScreen: undefined;
  ProductScreen: {id?: string; ubicacion?: Ubicacion};
  UbicacionNavigator: undefined;
  UbicacionScreen: {id?: string; name?: string};
  TopTabNavigator: undefined;
  ChequeoTiquetesScreen: undefined;
  ChequeoCamionesScreen: undefined;
  ModalidadScreen: undefined;
  DetalleTiqueteScreen: {nomUsuario:string, item: any, dataDetalle:any};
  DetalleTiqueteCamionScreen: {nomUsuario:string, item: any, dataDetalle:any};
  // LogoutScreen: undefined;
};
const Stack = createStackNavigator<ProductsStackParams>();

export const ProductsNavigator = () => {
  console.log('ProductsNavigator.tsx');
  return (
    <Stack.Navigator
      screenOptions={{
        cardStyle: {
          backgroundColor: 'white',
        },
        headerStyle: {
          elevation: 0,
          shadowColor: 'transparent',
        },
      }}>
      {/* <Stack.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{title: 'Ubicación'}}
        style={{textAlign: 'center'}}
      /> */}

      <Stack.Screen name="ProductScreen" component={ProductScreen} />
      <Stack.Screen name="ChequeoTiquetesScreen" component={ChequeoTiquetesScreen} />
      <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
      <Stack.Screen name="DetalleTiqueteCamionScreen" component={DetalleTiqueteCamionScreen} />
      {/* <Stack.Screen name="LogoutScreen" component={LogoutScreen} /> */}
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
    </Stack.Navigator>
  );
};
