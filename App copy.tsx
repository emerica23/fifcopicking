// In App.js in a new project

import * as React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {HomeScreen} from './src/screen/HomeScreen';
import {LoginScreen} from './src/screen/LoginScreen';
import {RegaliasScreen} from './src/screen/RegaliasScreen';


const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
      screenOptions={{headerShown: false,}}>
        <Stack.Screen name="HOME" component={HomeScreen} />
        <Stack.Screen name="LOGIN" component={LoginScreen} />
        <Stack.Screen name="REGALIAS" component={RegaliasScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;