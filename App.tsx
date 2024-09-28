import 'react-native-gesture-handler';
import React, { useCallback, useContext, useEffect } from 'react';
import * as eva from '@eva-design/eva';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { ChequeoCamionesScreen } from './src/presentation/screens/fifco/ChequeoCamionesScreen';
import { DetalleTiqueteScreen } from './src/presentation/screens/fifco/DetalleTiqueteScreen';
import { HomeScreen } from './src/presentation/screens/home/HomeScreen';
import { Alert, Text, useColorScheme, View } from 'react-native';
import { AsignacionAutomaticaScreen } from './src/presentation/screens/fifco/AsignacionAutomaticaScreen';
import { LectorCodigoBarrasScreen } from './src/presentation/screens/fifco/LectorCodigoBarrasScreen';
import { MarchamosScreen } from './src/presentation/screens/fifco/MarchamosScreen';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { AuthProvider } from './src/context/AuthContext';
// import { useAuthStore } from '../store/auth/useAuthStore';
import { LoginScreen } from './src/presentation/screens/auth/LoginScreen';
import { useAuthStore } from './src/presentation/store/auth/useAuthStore';
import SectionListApp from './src/presentation/screens/fifco/SectionList';

// Crear el StackNavigator
const Stack = createStackNavigator();

const StackNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
    <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
    <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} />
  </Stack.Navigator>
);

const ChequeoCamionesNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
    <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
    <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} />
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

const SideMenuNavigator = () => {
  // const { isAuthenticated } = useContext(AuthContext); // Obtenemos el estado de autenticación
  let userLoaded = false;
  const { logout, status } = useAuthStore();
  if (status === 'authenticated'){
    userLoaded = true;
}

const handleLogout = useCallback(() => {
  Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que quieres cerrar sesión?",
      [
          {
              text: "Cancelar",
              style: "cancel"
          },
          {
              text: "Sí", 
              onPress: () => {
                  logout();  // Ejecuta la función de logout
                  // navigation.replace('LoginScreen');  // Redirige al Login o a la pantalla deseada
              }
          }
      ]
    );
  }, [logout]);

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
    );
  };
  
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerType: 'slide',
        drawerActiveBackgroundColor: 'blue',
        drawerActiveTintColor: 'white',
        drawerItemStyle: {
          borderRadius: 100,
          paddingHorizontal: 20,
        },
      }}
    >
      {userLoaded ? (
        <>
          <Drawer.Screen name="Home" component={HomeScreen} />
          <Drawer.Screen name="Chequeo de Camiones" component={ChequeoCamionesNavigator} />
          <Drawer.Screen name="Lector Codigo Barras" component={LectorCodigoBarrasNavigator} />
          <Drawer.Screen name="Chequeo de Tiquetes" component={ChequeoTiquetesNavigator} />
          <Drawer.Screen name="SectionList" component={SectionListApp} />
          <Drawer.Screen
                name="Cerrar Sesion"
                component={StackNavigator}
                listeners={{
                    drawerItemPress: () => {
                        handleLogout();  // Llama a la función de logout cuando se presiona
                    }
                }}
            />
        </>
      ) : (
        <Drawer.Screen name="Login" component={LoginScreen} />
      )}
    </Drawer.Navigator>
  );
};


export const App = () => {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? eva.dark : eva.light;
  return (
    <>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={theme}>
        <NavigationContainer>
          <AuthProvider>      
            <SideMenuNavigator />
          </AuthProvider>
        </NavigationContainer>
      </ApplicationProvider>
    </>
  );
}
