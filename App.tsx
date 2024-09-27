import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
// import { HomeScreen } from './screens/HomeScreen';
// import { DetailsScreen } from './screens/DetailsScreen';
import { AnotherScreen } from './screens/AnotherScreen';
import { ChequeoCamionesScreen } from './src/presentation/screens/fifco/ChequeoCamionesScreen';
import { DetalleTiqueteScreen } from './src/presentation/screens/fifco/DetalleTiqueteScreen';
import { HomeScreen } from './src/presentation/screens/home/HomeScreen';
import { Text, View } from 'react-native';
import { AsignacionAutomaticaScreen } from './src/presentation/screens/fifco/AsignacionAutomaticaScreen';
import { LectorCodigoBarrasScreen } from './src/presentation/screens/fifco/LectorCodigoBarrasScreen';

// Crear el StackNavigator
const Stack = createStackNavigator();

const StackNavigator = () => (
  <Stack.Navigator>
    {/* <Stack.Screen name="HomeScreen" component={HomeScreen} /> */}
    <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
    <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
    <Stack.Screen name="AnotherScreen" component={AnotherScreen} />
  </Stack.Navigator>
);

const ChequeoCamionesNavigator = () => (
  <Stack.Navigator>
    {/* <Stack.Screen name="HomeScreen" component={HomeScreen} /> */}
    <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
    <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
    <Stack.Screen name="AnotherScreen" component={AnotherScreen} />
  </Stack.Navigator>
);

const LectorCodigoBarrasNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Lector Codigo Barras" component={LectorCodigoBarrasScreen} />
  </Stack.Navigator>
);

const ChequeoTiquetesNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="Asignacion Automatica" component={AsignacionAutomaticaScreen} />
  </Stack.Navigator>
);

// Crear el DrawerNavigator
const Drawer = createDrawerNavigator();

const SideMenuNavigator = () => (
  <Drawer.Navigator
    drawerContent={ (props) => <CustomDrawerContent {...props} /> }
    screenOptions = {{
      headerShown: true,
      drawerType:'slide',
      drawerActiveBackgroundColor: 'blue',
      drawerActiveTintColor: 'white',
      drawerItemStyle: {
          borderRadius: 100,
          paddingHorizontal: 20,
      },
    }}
  >
    <Drawer.Screen name="Home" component={HomeScreen} />
    {/* Aquí hacemos referencia al StackNavigator como un "screen" */}
    <Drawer.Screen name="Chequeo de Camiones" component={ChequeoCamionesNavigator} />
    <Drawer.Screen name="Lector Codigo Barras" component={LectorCodigoBarrasNavigator} />
    <Drawer.Screen name="Chequeo de Tiquetes" component={ChequeoTiquetesNavigator} />
    
  </Drawer.Navigator>
);

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
  return (
      <DrawerContentScrollView>
          <View
              style={{
                  height:200,
                  backgroundColor: 'grey',
                  margin: 30,
                  borderRadius:50,
              }}
          />
      <DrawerItemList { ...props} />
      <Text style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>Version 1.0</Text>
      </DrawerContentScrollView>
  )
}


export const App = () => {
  return (
    <NavigationContainer>
      <SideMenuNavigator />
    </NavigationContainer>
  );
}
