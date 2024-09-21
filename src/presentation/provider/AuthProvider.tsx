

import { View, Text } from 'react-native';
import React, { PropsWithChildren, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { RootStackParams } from '../navigation/StackNavigator';
import { StackNavigationProp } from '@react-navigation/stack';
import { useAuthStore } from '../store/auth/useAuthStore';

export const AuthProvider({ children }: PropsWithChildren) => {

    const navigation = useNavigation<StackNavigationProp<RootStackParams>>();
    const {checkStatus, status} = useAuthStore();

    useEffect(() => {
        checkStatus();
    }, [])
    
    useEffect(() =>{
        if (status!= 'checking'){
            navigation.reset({
                index:0,
                routes:[{name:'HomeScreen'}],
            })
        } else {
            navigation.reset({
                index:0,
                routes:[{name: 'LoginScreen'}],
            })
        }
    },[status])

    return (
        <View>
        <Text>AuthProvider</Text>
        </View>
    )
}