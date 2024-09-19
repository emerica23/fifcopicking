<<<<<<< HEAD
// In App.js in a new project

import * as React from 'react';
import { NavigationContainer, ParamListBase} from '@react-navigation/native';
import {
  createStackNavigator,
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {HomeScreen} from './src/screen/HomeScreen';
import {LoginScreen} from './src/screen/LoginScreen';
import {RegaliasScreen} from './src/screen/RegaliasScreen';
import { AuthContext } from './auth/AuthContext';
import { AuthManager } from './auth/AuthManager';
import AuthLoadingScreen from './src/screen/AuthLoadingScreen';
import SignInScreen from './src/screen/SignInScreen';
import DrawerMenuContent from './menus/DrawerMenu';

export type StackParamList = {
  Loading: undefined;
  SignIn: StackScreenProps<StackParamList, 'SignIn'>;
  Main: StackScreenProps<StackParamList, 'Main'>;
};

// const Stack = createNativeStackNavigator();
const Stack = createStackNavigator<StackParamList>();

type Props = {
  _navigation: StackNavigationProp<ParamListBase>;
};

export default function App({}: Props) {
  const [state, dispatch] = React.useReducer(
    (prevState: any, action: any) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return {
            ...prevState,
            userToken: action.token,
            isLoading: false,
          };
        case 'SIGN_IN':
          return {
            ...prevState,
            isSignOut: false,
            userToken: action.token,
          };
        case 'SIGN_OUT':
          return {
            ...prevState,
            isSignOut: true,
            userToken: null,
          };
      }
    },
    {
      isLoading: true,
      isSignOut: false,
      userToken: null,
    },
  );

  React.useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken = null;

      try {
        // Recuperar el token de usuario almacenado
        userToken = await AuthManager.getAccessTokenAsync();
      } catch (e) {
        // Maneja el error de recuperación de token
        console.error('Error al restaurar el token:', e);
      }
      // TEMPORARY
      dispatch({type: 'RESTORE_TOKEN', token: userToken});
    };

    bootstrapAsync();
  }, []);

  const authContext = React.useMemo(
    () => ({
      signIn: async () => {
        await AuthManager.signInAsync();
        const token = await AuthManager.getAccessTokenAsync();
        dispatch({type: 'SIGN_IN', token: token});
      },
      signOut: async () => {
        await AuthManager.signOutAsync();
        dispatch({type: 'SIGN_OUT'});
      },
    }),
    [],
  );

  return (    
    <AuthContext.Provider value={authContext}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Loading">
          {state.isLoading ? (
            <Stack.Screen name="Loading" component={AuthLoadingScreen} />
          ) : state.userToken == null ? (
            <Stack.Screen name="SignIn" component={LoginScreen} />
          ) : (
            <Stack.Screen name="Main" component={DrawerMenuContent} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
  );  
}
=======
// import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import {StyleSheet, Text, SafeAreaView, ImageBackground, KeyboardAvoidingView} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AuthProvider} from './src/context/AuthContext';
import {Navigator} from './src/navigator/Navigator';
import { StackNavigator } from './src/navigator/StackNavigator';
import { HellowWorldScreen } from './src/presentation/screens/HelloWorldScren';
import { CounterScreen } from './src/presentation/screens/CounterScreen';
import { CounterM3Screen } from './src/presentation/screens/CounterM3Screen';
import { PaperProvider } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import IonIcon from 'react-native-vector-icons/Ionicons';

const AppState = ({children}: any) => {

  try {
    return (
      <AuthProvider>
        <AuthProvider>{children}</AuthProvider>
      </AuthProvider>
    );
  } catch (err) {
    console.error(err);
  }
};

const App = () => {
  useEffect(() => {
    const rutas = [
      {
        id: 1,
        title: 'ZWM_SOLICITA_GUIA_V2',
        url: 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_SOLICITA_GUIA_V2',

      },
      {
        id: 2,
        title: 'ZWM_CAUSAS_RECHAZO_V2',
        url: 'https://na1.ai.dm-us.informaticacloud.com/active-bpel/rt/ws_ZWM_CAUSAS_RECHAZO_V2',

      },
      
    ];    
    AsyncStorage.setItem('rutas', JSON.stringify(rutas));  
  }, []);
    
  try {
    return (
      <PaperProvider
        settings={{
          icon: (props) => <IonIcon {...props }/>
        }}
      >
      <KeyboardAvoidingView style={{flex:1}} enabled={true} behavior={'padding'} >
      <SafeAreaView style={styles.container}>
        <NavigationContainer>
          {/* <ImageBackground source={require('./src/assets/FifcoBackground2.png')} style={styles.backgroundImage}>           */}
          <AppState>
            <Navigator/>
            {/* <StackNavigator/> */}
          </AppState>
          {/* </ImageBackground> */}
        </NavigationContainer>        
      </SafeAreaView>
      </KeyboardAvoidingView>
      </PaperProvider>      
    );
  } catch (err) {
    console.log(err.message);
  }
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop:10
  },
  title:{
    fontSize:45, 
    textAlign:'center',
    color:'black',
    padding:20
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover', // Para que la imagen cubra todo el área disponible
    position: 'absolute',
    width: '100%',
    height: '100%',
  },  

});

export default App;
>>>>>>> 250242813a4531d375cd0e23b8efffb7db778c27
