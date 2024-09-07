import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {ProductScreen} from '../screens/ProductScreen';
// import {ProductsScreen} from '../screens/ProductsScreen';
// import {SearchScreen} from '../screens/SearchScreen';
// import {LogoutScreen} from '../screens/LogoutScreen';
import {LoginScreen} from '../screens/LoginScreen';
import {LoginO365Screen} from '../screens/LoginO365Screen';

import {Ubicacion} from '../interfaces/appInterfaces';
import { ModalidadScreen } from '../screens/ModalidadScreen';
import { ModalidadLoginScreen } from '../screens/ModalidadLoginScreen';
import { ChequeoTiquetesScreen } from '../screens/ChequeoTiquetesScreen';
// import { Pagina1Screen } from '../screens/Pagina1Screen';
import { LectorCodigoBarrasScreen } from '../screens/LectorCodigoBarrasScreen';
import { AsignacionAutomaticaScreen } from '../screens/AsignacionAutomaticaScreen';
import { ChequeoCamionesScreen } from '../screens/ChequeoCamionesScreen';
import { ChequeoCamionesScreenCopy } from '../screens/ChequeoCamionesScreenCopy';
import { MarchamosScreen } from '../screens/MarchamosScreen';
import { MarchamosCamionScreen } from '../screens/MarchamosCamionScreen';
import { DetalleTiqueteScreen } from '../screens/DetalleTiqueteScreen';
import { DetalleTiqueteCamionScreen } from '../screens/DetalleTiqueteCamionScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

export type MolidadStackParams = {
  ProductsScreen: undefined;
  ProductScreen: {id?: string; ubicacion?: Ubicacion};
  UbicacionNavigator: undefined;
  UbicacionScreen: {id?: string; name?: string};
  TopTabNavigator: undefined;
  ChequeoTiquetesScreen: undefined;
  ChequeoCaminonesScreen: undefined;
  ModalidadScreen: undefined;
  ModalidadLoginScreen: undefined;
  Pagina1Scree: undefined;
  MarchamosScren: undefined;
  MarchamosCamionScren: undefined;
  // LogoutScreen: undefined;
};
const Stack = createStackNavigator<MolidadStackParams>();

export const ModalidadNavigator = () => {
  console.log('ModalidadNavigator');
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

      {/* <Stack.Screen name="ProductScreen" component={ProductScreen} /> */}
      <Stack.Screen name="ModalidadLoginScreen" component={ModalidadLoginScreen} options={{title:""}}/>
      <Stack.Screen name="ModalidadScreen" component={ModalidadScreen} options={{title:""}} />
      <Stack.Screen name="LectorCodigoBarrasScreen" component={LectorCodigoBarrasScreen} options={{title:""}}/>
      <Stack.Screen name="ChequeoTiquetesScreen" component={ChequeoTiquetesScreen} options={{title:""}}/>
      <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} options={{title:"Chequeo Camiones"}}/>
      {/* <Stack.Screen name="ChequeoCamionesScreenCopy" component={ChequeoCamionesScreenCopy} options={{title:"Chequeo Camiones Copy"}}/> */}
      <Stack.Screen name="AsignacionAutomaticaScreen" component={AsignacionAutomaticaScreen} options={{title:"Asignacion Automatica"}}/>
      <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} options={{title:"Detalle Tiquete"}}/>
      <Stack.Screen name="DetalleTiqueteCamionScreen" component={DetalleTiqueteCamionScreen} options={{title:"Detalle Tiquete Camion"}}/>
      <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} options={{title:"Marchamos"}}/>
      <Stack.Screen name="MarchamosCamionScreen" component={MarchamosCamionScreen} options={{title:"Marchamos Camion"}}/>
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} options={{title:"Settings"}}/>
      {/* <Stack.Screen
        name="ChequeoTiquetesScreen"
        options={{title: 'Chequeo Tiquetes'}}
        component={ChequeoTiquetesScreen}
      /> */}

      {/* <Stack.Screen name="LogoutScreen" component={LogoutScreen} /> */}
      <Stack.Screen name="LoginScreen" component={LoginScreen}  options={{title:"Ingreso con cuenta Fifco"}}/>
      <Stack.Screen name="LoginO365Screen" component={LoginO365Screen}  options={{title:"Ingreso con Office 365"}}/>
    </Stack.Navigator>
  );
};
