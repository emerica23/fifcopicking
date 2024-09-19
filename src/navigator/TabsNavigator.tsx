import React from 'react';
import {Platform, Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {StackNavigator} from './StackNavigator';
import {colores} from '../theme/appTheme';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';
import {TopTabNavigator} from './TopTabNavigator';
import Icon from 'react-native-vector-icons/Ionicons';

export const Tabs = () => {
  return <TabsAndroid />;
};

const BottonTabAndroid = createMaterialBottomTabNavigator();

const TabsNavigator = () => {
  return (
    <BottonTabAndroid.Navigator
      sceneAnimationEnabled={true}
      barStyle={{
        backgroundColor: colores.primary,
      }}
      screenOptions={({route}) => ({
        tabBarIcon: ({color, focused}) => {
          let iconName: string = '';
          switch (route.name) {
            case 'StackNavigator':
              iconName = 'bookmarks-outline';
              break;
          }
          return <Icon name={iconName} size={22} color={color} />;
        },
      })}>
      <BottonTabAndroid.Screen
        name="StackNavigator"
        options={{title: 'Chequeo'}}
        component={StackNavigator}
      />
    </BottonTabAndroid.Navigator>
  );
};
