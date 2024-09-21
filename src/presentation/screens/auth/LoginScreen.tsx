/* eslint-disable react-native/no-inline-styles */
import { Button, Input, Layout, Text } from '@ui-kitten/components';
import React, { useState } from 'react';
import { Alert, useWindowDimensions } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { MyIcon } from '../../components/ui/MyIcon';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigation/StackNavigator';
import { API_URL, STAGE } from '@env';
import { useAuthStore } from '../../store/auth/useAuthStore';
import { AuthManager } from '../../../actions/auth/AuthManager';
import { decodeToken } from '../../../services/jwtService';
import { authLogin } from '../../../actions/auth/auth';

interface Props extends StackScreenProps<RootStackParams, 'LoginScreen'>{}

export const LoginScreen = ({navigation}:Props)=> {
    const { login } = useAuthStore();
    const [isPosting, setIsPosting] = useState(false);
    const [form, setForm] = useState({
        email:'',
        password:'',
    });

    const { height } = useWindowDimensions();

    const onLogin = async() =>{
        // if ( form.email.length === 0 || form.password.length === 0){
        //     return;
        // }
        setIsPosting(true);

        // const wasSuccessful = await login(form.email, form.password);
        console.log('Haciendo login....');
        // const wasSuccessful = await AuthManager.signInAsync();
        const wasSuccessful = await authLogin();
        setIsPosting(false);
        console.log('Datos del usuario: ', wasSuccessful?.user);

        if (wasSuccessful) {return;}

        Alert.alert('Error','Usuario o contrasena incorrectos');
    }

    
    return (
      <Layout style={{flex:1}}>
        <ScrollView style={{marginHorizontal:40}}>
            <Layout style={{paddingTop: height *0.35}}>
                <Text category='h1'>Ingresar</Text>
                <Text category='p2'>Por favor, ingrese para continuar</Text>
            </Layout>
            {/* Inputs */}
            <Layout style={{ marginTop:20}}>
                <Input
                    placeholder="Correo electronico"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={form.email}
                    onChangeText={ (email) => setForm({ ...form, email})}
                    accessoryLeft={<MyIcon name="email-outline"/>}
                    style={{marginBottom:10}}
                />
                <Input
                    placeholder="Contrasena"
                    autoCapitalize="none"
                    secureTextEntry
                    value={form.password}
                    onChangeText={ (password) => setForm({ ...form, password})}
                    style={{marginBottom:10}}
                />
            </Layout>

            <Text>{ JSON.stringify(form, null,2)}</Text>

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