import React, {useContext} from 'react';
import {createStackNavigator} from '@react-navigation/stack';

// import {AuthContext} from '../context/AuthContext';

import {LoginScreen} from '../screens/LoginScreen';
import {ProductsNavigator} from './ProductsNavigator';
import { ModalidadNavigator } from './ModalidadNavigator';
// import { ModalidadLoginNavigator } from './ModalidadLoginNavigator';
import { StackNavigator } from './StackNavigator';
import { TopTabNavigator } from './TopTabNavigator';
import { AuthContext } from '../actions/auth/AuthContext';

const Stack = createStackNavigator();

export const Navigator = () => {
  const {} = useContext(AuthContext);
  // const status = 'authenticated';

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: {
          backgroundColor: 'white',
        },
      }}>
      <Stack.Screen
        name="ModalidadNavigator"
        component={ModalidadNavigator}
        options={{title:"Modalidad Login"}}
      />

      {/* {status !== 'authenticated' ? (
        <>
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
        </>
      ) : (
        <Stack.Screen
          name="ModalidadNavigator"
          component={ModalidadNavigator}
        />                
      )} */}
    </Stack.Navigator>
  );
};
