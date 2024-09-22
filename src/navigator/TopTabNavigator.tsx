import React, {useContext} from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {colores} from '../theme/appTheme';
import {Text} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {PendientesScreen} from '../screens/PendientesScreen';
import {UbicacionScreen} from '../screens/UbicacionScreen';
import {ProductsScreen} from '../screens/ProductsScreen';
import {AuthContext} from '../context/AuthContext';
import {LogoutScreen} from '../screens/LogoutScreen';

const Tab = createMaterialTopTabNavigator();

export const TopTabNavigator = () => {
  console.log('TopTabNavitagor.tsx');

  const {signIn, signOut, logOut, authState} = useContext(AuthContext);

  const {top: paddingTop} = useSafeAreaInsets();
  return (
    <Tab.Navigator
      style={{
        paddingTop,
      }}
      sceneContainerStyle={{
        backgroundColor: 'white',
      }}
      screenOptions={{
        // tabBarOptions={{
        pressColor: colores.primary,
        showIcon: true,
        indicatorStyle: {
          backgroundColor: colores.primary,
        },
        style: {
          borderTopColor: colores.primary,
          borderTopWidth: 0,
          elevation: 0,
        },
      }}
      screenOptions={({route}) => ({
        tabBarIcon: ({color, focused}) => {
          let iconName: String = '';
          switch (route.name) {
            case 'Salir':
              iconName = 'exit';
              break;
            case 'Pendiente':
              iconName = 'navigate-circle-outline';
              break;
          }
          return <Icon name={iconName} size={22} color={color} />;

          return <Text style={{color}}>{iconName}</Text>;
        },
      })}>
      {/* {authState.isLoggedIn && ( */}
      {/* {true && <Tab.Screen name="Pendientes" component={ProductsScreen} />} */}
      {/* <Tab.Screen name="Pendientes" component={PendientesScreen} /> */}
      {/* <Tab.Screen name="Pendientes" component={UbicacionScreen} /> */}
      <Tab.Screen name="Fifco" component={UbicacionScreen} />
      <Tab.Screen name="Salir" component={LogoutScreen} />
    </Tab.Navigator>
  );
};
