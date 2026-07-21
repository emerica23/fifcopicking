import React from 'react';

import { createStackNavigator, StackCardStyleInterpolator } from '@react-navigation/stack';
// import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { ProductScreen } from '../screens/product/ProductScreen';
import { LoadingScreen } from '../screens/loading/LoadingScreen';
import { ChequeoCamionesScreen } from '../screens/fifco/ChequeoCamionesScreen';
import { LectorCodigoBarrasScreen } from '../screens/fifco/LectorCodigoBarrasScreen';
import { AsignacionAutomaticaScreen } from '../screens/fifco/AsignacionAutomaticaScreen';
import { DetalleTiqueteScreen } from '../screens/fifco/DetalleTiqueteScreen';
import { DetalleTiqueteCamionScreen } from '../screens/fifco/DetalleTiqueteCamionScreen';

export type RootStackParams = {
    LoadingScreen : undefined;
    LoginScreen : undefined;
    RegisterScreen : undefined;
    HomeScreen : undefined;
    ProductScreen : {id?: string};
    DetalleTiqueteScreen: {nomUsuario:string, item: any, dataDetalle:any};
    ChequeoTiquetesScreen: undefined;
    ChequeoCamionesScreen: undefined;  
}

const Stack = createStackNavigator<RootStackParams>();

const fadeAnimation: StackCardStyleInterpolator = ({ current}) => {
  return{
    cardStyle:{
      opacity: current.progress,
    },
  };
};

export const StackNavigator = () => {
  return (
    <Stack.Navigator
        initialRouteName="LoadingScreen"
        screenOptions={{
          headerShown: false,
          // cardStyleInterpolator: fadeAnimation,
        }}
    >
      <Stack.Screen 
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="LoadingScreen"
        component={LoadingScreen} />
      <Stack.Screen 
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="LoginScreen"
        component={LoginScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="ChequeoCamionesScreen"
        component={ChequeoCamionesScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="LectorCodigoBarrasScreen"
        component={LectorCodigoBarrasScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="AsignacionAutomaticaScreen"
        component={AsignacionAutomaticaScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="DetalleTiqueteScreen"
        component={DetalleTiqueteScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="DetalleTiqueteCamionScreen"
        component={DetalleTiqueteCamionScreen} />
      <Stack.Screen
        options={{cardStyleInterpolator: fadeAnimation}} 
        name="HomeScreen"
        component={HomeScreen} />
      <Stack.Screen 
        name="ProductScreen"
        component={ProductScreen} />
    </Stack.Navigator>
  );
}
