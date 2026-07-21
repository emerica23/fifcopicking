import 'react-native-gesture-handler';
import React, { useCallback, useContext, useEffect, useState } from 'react';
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
import LectorCodigoBarrasScreen from './src/presentation/screens/fifco/LectorCodigoBarrasScreen';
import { MarchamosScreen } from './src/presentation/screens/fifco/MarchamosScreen';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { AuthProvider } from './src/context/AuthContext';
import { LoginScreen } from './src/presentation/screens/auth/LoginScreen';
import { useAuthStore } from './src/presentation/store/auth/useAuthStore';
import { StorageAdapter } from './src/config/adapters/storage-adapter';
import { PaperProvider } from 'react-native-paper';
import { authCheckStatus } from './src/actions/auth/auth';
import { DetalleTiqueteCamionScreen } from './src/presentation/screens/fifco/DetalleTiqueteCamionScreen';
import DespachoCamionScreen from './src/presentation/screens/fifco/DespachoCamionScreen';
import { ChequeoCamionDetalleScreen } from './src/presentation/screens/fifco/ChequeoCamionDetalleScreen';
import CamionesScreen from './src/presentation/screens/fifco/CamionesScreen';
import CamionesDetallesScreen from './src/presentation/screens/fifco/CamionesDetallesScreen';
import TiquetesScreen from './src/presentation/screens/fifco/TiquetesScreen';
import TiquetesDetallesScreen from './src/presentation/screens/fifco/TiquetesDetallesScreen';
import TiquetesDetallesCbScreen from './src/presentation/screens/fifco/TiquetesDetallesCbScreen';
import TiquetesPendientesScreen from './src/presentation/screens/fifco/TiquetesPendientesScree';

// Crear el StackNavigator
const Stack = createStackNavigator();


const ChequeoCamionesNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="ChequeoCamionesScreen" component={ChequeoCamionesScreen} />
    <Stack.Screen name="ChequeoCamionDetalleScreen" component={ChequeoCamionDetalleScreen} />
    <Stack.Screen name="DetalleTiqueteScreen" component={DetalleTiqueteScreen} />
    <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} />
  </Stack.Navigator>
);

const LectorCodigoBarrasNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="LectorCodigoBarras"
      component={LectorCodigoBarrasScreen}
      options={{ unmountOnBlur: true }} // 👈 clave
    />
    <Stack.Screen name="DetallesTiquetesCb" component={TiquetesDetallesCbScreen} />
    <Stack.Screen name="DetallesPendientesCb" component={TiquetesPendientesScreen} />
  </Stack.Navigator>
);

const ChequeoTiquetesNavigator = () => (
  <Stack.Navigator>
    {/* <Stack.Screen name="Asignacion Automatica" component={AsignacionAutomaticaScreen} /> */}
    <Stack.Screen name="ChequeoTiquetes" component={TiquetesScreen} />
    <Stack.Screen name="DetallesTiquetes" component={TiquetesDetallesScreen} />
  </Stack.Navigator>
);

const CamionesNavigator = () => (
  <Stack.Navigator>
    {/* <Stack.Screen name="Chequeo de Tiquetes" component={DespachoCamionScreen} /> */}
    <Stack.Screen name="ChequeoCamiones" component={CamionesScreen} />
    <Stack.Screen name="CamionesDetalles" component={CamionesDetallesScreen} />
    <Stack.Screen name="MarchamosScreen" component={MarchamosScreen} />
  </Stack.Navigator>
);

// Crear el DrawerNavigator
const Drawer = createDrawerNavigator();

const SideMenuNavigator = () => {
  let userLoaded = false;
  const { logout, status } = useAuthStore();
  const [userName, setUserName] = useState<string | null>(null); // Estado para almacenar el nombre del usuario
  const [userId, setUserId] = useState<string | null>(null); // Estado para almacenar el nombre del usuario
    
  if (status === 'authenticated'){
    userLoaded = true;
  }

  useEffect(() => {
    const getUserData = async () => {
      // Obtén el nombre del usuario desde StorageAdapter
      const storedUserName = await StorageAdapter.getItem('userName');
      const storedUserId = await StorageAdapter.getItem('userId');
      setUserName(storedUserName); // Actualiza el estado con el nombre del usuario
      setUserId(storedUserId); // Actualiza el estado con el nombre del usuario
    };

    if (status === 'authenticated') {
      userLoaded = true;
      getUserData(); // Llama a la función para obtener el nombre del usuario
    }
  }, [status]);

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
            >
              <Text style={{ textAlign: 'center', marginTop: 20, fontSize: 18, color: 'white' }}>
                {userName ? `Bienvenido, ${userName}` : 'Cargando...'}
              </Text>              
              <Text style={{ textAlign: 'center', marginTop: 20, fontSize: 18, color: 'white' }}>
                {userId ? ` ${userId}` : 'Cargando...'}
              </Text>              
            </View>
        <DrawerItemList { ...props} />
        <Text style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>Version 1.0.44</Text>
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
          <Drawer.Screen name="Menu" component={HomeScreen} />
          {/* <Drawer.Screen name="Chequeo de Camiones" component={ChequeoCamionesNavigator} /> */}
          <Drawer.Screen name="Chequeo Camiones" component={CamionesNavigator}/>
          {/* <Drawer.Screen name="Lector Codigo Barras" component={LectorCodigoBarrasNavigator} /> */}
          <Drawer.Screen
            name="Lector Codigo Barras"
            component={LectorCodigoBarrasNavigator}
            listeners={({ navigation }) => ({
              drawerItemPress: (e) => {
                e.preventDefault(); // Evita que navegue sin parámetros
                navigation.navigate('Lector Codigo Barras', {
                  screen: 'LectorCodigoBarras', // 👈 nombre de la pantalla dentro del stack
                  params: { skipCheck: false, ts: Date.now() }  // 👈 forzamos validación
                });
              },
            })}
          />

          <Drawer.Screen name="Chequeo de Tiquetes" component={ChequeoTiquetesNavigator} />
          {/* <Drawer.Screen name="Pruebas" component={PruebaNavigator}/> */}
          <Drawer.Screen
                name="Cerrar Sesion"
                component={HomeScreen}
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

  const getUserData = async () => {
    const {user, token} = await authCheckStatus();
    console.log("USER", user);
    console.log("TOKEN", token);
  };

  useEffect(() =>{
    getUserData();
  }, []);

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
};

