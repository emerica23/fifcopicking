// Copyright (c) Microsoft.
// Licensed under the MIT license.

// Adapted from https://reactnavigation.org/docs/auth-flow
import React from 'react';
import {/*Alert,*/ Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
//import {ParamListBase} from '@react-navigation/native';
import {StackScreenProps} from '@react-navigation/stack';

import {StackParamList} from '../App';
import { colors } from '../utils/colors';
import { AuthContext } from '../../auth/AuthContext';

type SignInProps = StackScreenProps<StackParamList, 'SignIn'>;

export default class SignInScreen extends React.Component<SignInProps> {
  static contextType = AuthContext;
  context!: React.ContextType<typeof AuthContext>;

  _signInAsync = async () => {
    await this.context.signIn();
  };

  componentDidMount() {
    this.props.navigation.setOptions({
      title: 'Por favor iniciar sesion',
      headerShown: true,
    });
  }

  render() {
    return (    
      <View style={styles.container}>        
        {/* <Image source={FifcoLogo} style={styles.logo}/> */}
        {/* <Image source={require('../assets/BannerFifco.png')} style={styles.banner}/> */}
        <Text style={styles.title}>Sistema de Picking</Text>
        <View style={styles.buttonContainer}>
            <TouchableOpacity 
                style={[styles.loginButtonWrapper, {backgroundColor:colors.fifco}]}
                onPress={this._signInAsync}
            >
                <Image 
                    // source={require("../assets/microsoft-365-logo.png")} 
                    style={styles.microsoft365Image}
                />

                <Text style={styles.loginButtonText}>Iniciar Sesion</Text>
            </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContainer:{
    marginTop:20,
  },  
  logo:{
    height:100,
    width:300,
    marginVertical:10
  },
  banner:{
      height:240,
      width:450,
      marginVertical:20
  },
  title:{
      fontSize:36,
      fontFamily: 'Arial',
      color:colors.primary
  },
  description:{
      fontSize:18,
      paddingHorizontal:20,
      textAlign:'center',
      color:colors.secondary,
      fontFamily: 'Arial',
      marginVertical:10
  },
  buttonContainer:{
      marginTop:10,
      flexDirection:'row',
      borderWidth:1,
      borderColor:colors.primary,
      width:"80%",
      height:60,
      borderRadius:98
  },
  loginButtonWrapper:{
      justifyContent:'center',
      alignItems:'center',
      width:'100%',
      backgroundColor:colors.fifco,
      borderRadius:100
  },
  loginButtonText:{
      color:colors.white,
      fontSize:18,
      fontFamily:'Arial',
      fontWeight:'bold'
  },
  microsoft365Image:{
    height:20,
    width:20,
    padding:20,
    marginRight:20
  }
});
