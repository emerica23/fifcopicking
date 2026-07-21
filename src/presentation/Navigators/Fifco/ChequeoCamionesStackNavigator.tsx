import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
// import ChequeoCamionesScreen from '../../Screens/Companies/CreateCompany/Actions/FoundCompany';
// import DetalleTiqueteScreen} from '../../Screens/Companies/CreateCompany/Actions/NotFoundCompany';
// import MarchamosScreen from '../../Screens/Companies/CreateCompany/CreateCompany';
import {GeneralOptions, ModalOptions} from '../Styles/NavigatorOptions';
import { ChequeoCamionesScreen } from '../../screens/fifco/ChequeoCamionesScreen';
import { DetalleTiqueteScreen } from '../../screens/fifco/DetalleTiqueteScreen';
import { MarchamosScreen } from '../../screens/fifco/MarchamosScreen';

export type ChequeoCamionesStackParams = {
    ChequeoCamionesScreen: undefined;
    DetalleTiqueteScreen: {nomUsuario:string, item: any, dataDetalle:any};
    MarchamosScreen: undefined;
};

export const ChequeoCamionesStackNavigator = () => {
  const Stack = createNativeStackNavigator<ChequeoCamionesStackParams>();

  return (
    <Stack.Navigator screenOptions={GeneralOptions}>
      <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
      <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} options={ModalOptions} />
      <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} options={ModalOptions} />
    </Stack.Navigator>
  );
};
