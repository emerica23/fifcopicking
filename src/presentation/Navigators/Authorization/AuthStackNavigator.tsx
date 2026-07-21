import {createStackNavigator} from '@react-navigation/stack';
import React from 'react';
import {AuthOptions} from '../../Screens/Authentication/AuthOptions';
import {PasscodeScreen} from '../../Screens/Authentication/Login/PasscodeScreen';
import {RequestPhoneScreen} from '../../Screens/Authentication/Login/RequestPhoneScreen';
import {NewUserPasscodeScreen} from '../../Screens/Authentication/Signup/NewUserPasscodeScreen';
import {NewUserRequestPhoneScreen} from '../../Screens/Authentication/Signup/NewUserRequestPhoneScreen';

export type AuthStackParams = {
  AuthOptions: undefined;
  RequestPhoneScreen: {fullPhoneNumber: string};
  PasscodeScreen: {username: string};
  NewUserRequestPhoneScreen: {fullPhoneNumber?: string};
  NewUserPasscodeScreen: {username: string};
};

export const AuthStackNavigator = () => {
  const Stack = createStackNavigator<AuthStackParams>();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
      }}>
      <Stack.Screen name="AuthOptions" component={AuthOptions} />
      <Stack.Screen name="RequestPhoneScreen" component={RequestPhoneScreen} />
      <Stack.Screen name="PasscodeScreen" component={PasscodeScreen} />
      <Stack.Screen name="NewUserRequestPhoneScreen" component={NewUserRequestPhoneScreen} />
      <Stack.Screen name="NewUserPasscodeScreen" component={NewUserPasscodeScreen} />
    </Stack.Navigator>
  );
};
