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
