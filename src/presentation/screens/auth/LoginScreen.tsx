/* eslint-disable react-native/no-inline-styles */
import { Button, Input, Layout, Text } from '@ui-kitten/components';
import React, { useState } from 'react';
import { Alert, Image, StyleSheet, useWindowDimensions } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { MyIcon } from '../../components/ui/MyIcon';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigation/StackNavigator';
import { useAuthStore } from '../../store/auth/useAuthStore';
import { colors } from '../../../utils/colors';
// import { logout } from 'react-native-app-auth';

interface Props extends StackScreenProps<RootStackParams, 'LoginScreen'>{}

export const LoginScreen = ({navigation}:Props)=> {
    const { login, logout } = useAuthStore();
    const [isPosting, setIsPosting] = useState(false);

    const { height } = useWindowDimensions();

    const onLogin = async() =>{
        setIsPosting(true);

        // const wasSuccessful = await authLogin();
        const wasSuccessful = await login();
        setIsPosting(false);

        if (wasSuccessful) {
            console.log('Resultado del Login:', wasSuccessful);
            return;
        }else{
            logout();
            Alert.alert('Error','Usuario o contraseña incorrectos');
        }

    }

    
    return (
      <Layout style={{flex:1}}>
        <Layout>
            <Image source={require('../../../assets/FifcoLogo.png')} style={styles.logo}/>
            <Image source={require('../../../assets/BannerFifco.png')} style={styles.banner}/>
        </Layout>
        <ScrollView style={{marginHorizontal:40}}>
            <Layout>
                <Text category='h5'>Presione el boton Ingresar para QA</Text>
            </Layout>
            {/* Inputs */}
            <Layout style={{ marginTop:10}}>
                <Text></Text>
            </Layout>

            { /* space */ }
            <Layout style={{height:10}}/>

            { /* Button */ }
            <Layout>
                <Button
                    disabled={isPosting}
                    accessoryRight={<MyIcon name='arrow-forward-outline' white/>}
                    onPress={onLogin}> Ingresar   
                </Button>
            </Layout>
        </ScrollView>
      </Layout>
    );
};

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
      height:150,
      width:280,
      resizeMode: 'contain',
      marginVertical:10,
      alignSelf:'center'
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
        marginVertical:10,
      alignSelf:'center'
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
  
  