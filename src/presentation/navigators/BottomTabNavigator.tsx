import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '../screens/home/HomeScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { AsignacionAutomaticaScreen } from '../../screens/AsignacionAutomaticaScreen';
import { ModalidadScreen } from '../../screens/ModalidadScreen';
import { ChequeoCamionesScreen } from '../../screens/ChequeoCamionesScreen';
import { ChequeoTiquetesScreen } from '../../screens/ChequeoTiquetesScreen';
import { LectorCodigoBarrasScreen } from '../../screens/LectorCodigoBarrasScreen';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      {/* <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} /> */}
      <Tab.Screen name="Asignacion" component={AsignacionAutomaticaScreen} />
      <Tab.Screen name="Camiones" component={ChequeoCamionesScreen} />
      <Tab.Screen name="Lector" component={LectorCodigoBarrasScreen} />
      {/* <Tab.Screen name="Camiones" component={ChequeoCamionesScreen} /> */}
    </Tab.Navigator>
  );
}