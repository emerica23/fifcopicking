// import './gesture-handler';
import 'react-native-gesture-handler';

import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import * as eva from '@eva-design/eva';
import { EvaIconsPack } from '@ui-kitten/eva-icons';

import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StackNavigator } from './presentation/navigation/StackNavigator';
import { useColorScheme } from 'react-native';
import { AuthProvider } from './presentation/providers/AuthProvider';
import { SideMenuNavigator } from './presentation/navigation/SideMenuNavigator';

export const ProductsApp = () => {
    const colorScheme = useColorScheme();
    const theme = colorScheme === 'dark' ? eva.dark : eva.light;
    // const backgroundColor = (colorScheme === 'dark')
    //     ? theme['color-basic-800']
    //     : theme['color-basic-1000'];

    return (
        <>
            <IconRegistry icons={EvaIconsPack} />
            <ApplicationProvider {...eva} theme={theme}>
                <NavigationContainer>
                <AuthProvider>
                    {/* <StackNavigator/> */}
                    <SideMenuNavigator/>
                </AuthProvider>
            </NavigationContainer>
            </ApplicationProvider>
        </>
    )
}
