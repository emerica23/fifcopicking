import React from 'react';

import {createStackNavigator} from '@react-navigation/stack';
import {LoginScreen} from '../screens/LoginScreen';
import {ChequeoTiquetesScreen} from '../screens/ChequeoTiquetesScreen';
import {ChequeoCamionesScreen} from '../screens/ChequeoCamionesScreen';
import {Pagina1Screen} from '../screens/Pagina1Screen';

export type RootStackParams = {
  LoginScreen: undefined;
  ChequeoTiquetesScreen: undefined;
  ChequeoCamionesScreen: undefined;
  ChequeoCamionesScreenCopy: undefined;
  // Pagina2Screen: {id: number; name: string};
};

const Stack = createStackNavigator();
//const Stack = createStackNavigator<RootStackParams>();

export const StackNavigator = () => {
  return (
    <Stack.Navigator
      // initialRouteName="LoginScreen"
      // initialRouteName="PendientesScreen"
      screenOptions={{
        headerStyle: {elevation: 0, shadowColor: 'transparent'},
        cardStyle: {backgroundColor: 'white'},
      }}>
      {/* <Stack.Screen
        name="LoginScreen"
        options={{title: 'LoginScreen'}}
        component={LoginScreen}
      /> */}
      <Stack.Screen
        name="ChequeoTiquetesScreen"
        options={{title: 'Chequeo Tiquetes'}}
        component={ChequeoTiquetesScreen}
      />
    </Stack.Navigator>
  );
};
