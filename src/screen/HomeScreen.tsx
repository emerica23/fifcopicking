import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { colors } from '../utils/colors';
import { useNavigation } from '@react-navigation/native';
import { AuthConfig } from '../../auth/AuthConfig';
import { authorize } from 'react-native-app-auth';
import { jwtDecode } from 'jwt-decode';
 
export const HomeScreen = () => {
    const navitagion = useNavigation();

    const handleLogin = () =>{
        navitagion.navigate("LOGIN");
    }

    const [autorizado, setAutorizado] = useState(false);

    async function signIn() {
      try {    
        const result = await authorize(AuthConfig);
        
        const decoded = jwtDecode(result.accessToken);
        const currentTime = Date.now()/1000;
        console.log('Jwt Decoded:', decoded);
        console.log('Given Name:', decoded["given_name"]);
        console.log('Family Name:', decoded["family_name"]);
        if (result.accessToken){
          setAutorizado(true);
        }else{
          setAutorizado(false);
        }
      } catch (error) {
        console.error('Authorization Error:', error);
      }
    }

    return (
        <View style={styles.container }>
            <Image source={require("../assets/FifcoLogo.png")} style={styles.logo}/>
            <Image source={require("../assets/BannerFifco.png")} style={styles.banner}/>
            <Text style={styles.title}>Sistema de Picking</Text>
            <Text style={styles.description}>App para control de despachos</Text>
            <View style={styles.buttonContainer}>
            <TouchableOpacity 
                    style={[styles.loginButtonWrapper, {backgroundColor:colors.fifco}]}                    
                    onPress={signIn}
                >
                    <Image 
                        source={require("../assets/microsoft-365-logo.png")} 
                        style={styles.microsoft365Image}
                    />
                    <Text style={styles.loginButtonText}>Iniciar Sesion</Text>
                </TouchableOpacity>

                {/* <TouchableOpacity 
                    style={[styles.loginButtonWrapper, {backgroundColor:colors.fifco}]}
                    onPress={handleLogin}
                >
                    <Text style={styles.loginButtonText}>Iniciar sesion</Text>
                </TouchableOpacity> */}
            </View>
        </View>
      );
}

// export default HomeScreen

const styles = StyleSheet.create({
    container:{
        flex: 1, 
        backgroundColor: colors.white,
        alignItems: 'center', 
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
})