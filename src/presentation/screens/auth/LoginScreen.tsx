import { Button, Input, Layout, Text } from '@ui-kitten/components';
import React from 'react';
import { useWindowDimensions } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { MyIcon } from '../../components/ui/MyIcon';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigation/StackNavigator';
import { API_URL, STAGE } from '@env';

interface Props extends StackScreenProps<RootStackParams, 'LoginScreen'>{}

export const LoginScreen = ({navigation}:Props)=> {
    const { height } = useWindowDimensions();

    console.log({apiUrl: API_URL, stage: STAGE});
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
                    placeholder='Correo electronico'
                    keyboardType='email-address'
                    autoCapitalize='none'
                    accessoryLeft={<MyIcon name='email-outline'/>}
                    style={{marginBottom:10}}
                />
                <Input
                    placeholder='Contrasena'
                    autoCapitalize='none'
                    secureTextEntry
                    style={{marginBottom:20}}
                />                
            </Layout>

            { /* space */ }
            <Layout style={{height:10}}/>

            { /* Button */ }
            <Layout>
                <Button
                    accessoryRight={<MyIcon name='arrow-forward-outline' white/>}
                    onPress={()=> navigation.navigate('HomeScreen')}
                >                 
                    Ingresar   
                </Button>
            </Layout>
        </ScrollView>
      </Layout>
    )
}