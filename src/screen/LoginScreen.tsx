import React, {useState} from 'react'
import {Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import { AuthManager } from '../../auth/AuthManager';
import {colors} from '../utils/colors';

// import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
// import {authorize} from 'react-native-app-auth';
// import { AuthConfig } from '../../auth/AuthConfig';




export const LoginScreen = () => {
    const [autorizado, setAutorizado] = useState(false);
    const navigation = useNavigation();
    
    const handleGoBack = () =>{
        navigation.goBack();
    }

    async function signIn() {
      try {    
        const result = await AuthManager.signInAsync();
        if (result){
          setAutorizado(true);           
        }else{
          setAutorizado(false);
        }
      } catch (error) {
        Alert.alert('Error', 'No se pudo autenticar');
        console.error('Authorization Error:', error);
      }
    }
  
  return (
    <View style={styles.container}>
        <View style={styles.headerLogo}>
            <TouchableOpacity 
                style={styles.backButtonWrapper}
                onPress={handleGoBack}
            >
                <Ionicons 
                    name={"arrow-back-outline"} 
                    color={colors.fifco}
                    size={30}                
                />
            </TouchableOpacity>
            <Image source={require("../assets/FifcoLogo.png")} style={styles.logo}/>
        </View>
        <View style={styles.textContainer}>
            <Text style={styles.headingText}>Hola,</Text>
            <Text style={styles.headingText}>Bienvenido Campeon!</Text>
        </View>
        <View style={styles.formContainer}>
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
            </View>

        </View>
    </View>
  )
}

// export default LoginScreen

const styles = StyleSheet.create({    
    container:{
        flex:1,
        backgroundColor:colors.white,
        padding:20
    },
    backButtonWrapper:{
        height:40,
        width:40,
        backgroundColor:colors.gray,
        borderRadius:20,
        justifyContent:'center',
        alignItems:'center'
    },
    textContainer:{
        marginVertical:20,
    },
    headingText:{
        fontSize:32,
        color:colors.primary,
        fontWeight:'bold',
        fontFamily: 'Arial'
    },
    formContainer:{
        marginTop:20,
    },
    inputContainer:{
        borderWidth:1,
        borderColor:colors.secondary,
        borderRadius:100,
        paddingHorizontal: 20,
        flexDirection:'row',
        alignItems:'center',
        padding:2,
        marginVertical:5,
    },
    textInput:{
        flex:1,
        paddingHorizontal:10,
        fontFamily: 'Arial',
        fontSize:15
    },
    logo:{
        height:75,
        width:300,
        marginVertical:5
    },
    headerLogo:{
        alignContent:'center',
        flexDirection:'row',
        alignItems:'center'
    },
    buttonContainer:{
        marginTop:20,
        flexDirection:'row',
        borderWidth:1,
        borderColor:colors.primary,
        width:"100%",
        height:60,
        borderRadius:98,
        alignItems:'center',
        alignContent:'center'
    },
    loginButtonWrapper:{
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        alignContent:'center',
        width:'100%',
        backgroundColor:colors.fifco,
        borderRadius:100,
        alignSelf:'center',
        height:60,
        borderWidth:1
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