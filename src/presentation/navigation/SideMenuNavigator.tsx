import React, { useCallback } from 'react';
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList
} from '@react-navigation/drawer';
import {StackScreenProps} from '@react-navigation/stack';
import { StackParamList } from '../../../App';
import { HomeScreen } from '../screens/home/HomeScreen';
import { StackNavigator } from './StackNavigator';
import { useNavigation } from '@react-navigation/native';
import CustomRowCamiones from '../../components/CustomRowCamiones';
import { Alert, Text, View } from 'react-native';
import { useAuthStore } from '../store/auth/useAuthStore';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { ChequeoCamionesScreen } from '../screens/fifco/ChequeoCamionesScreen';
import { LectorCodigoBarrasScreen } from '../screens/fifco/LectorCodigoBarrasScreen';
import { AsignacionAutomaticaScreen} from '../screens/fifco/AsignacionAutomaticaScreen';
import { ChequeoCamionesStackNavigator } from '../Navigators/Fifco/ChequeoCamionesStackNavigator';

const Drawer = createDrawerNavigator();

export const SideMenuNavigator = ({navigation}:{navigation:any}) => {

    let userLoaded = false;
    const { logout, status } = useAuthStore();
    if (status === 'authenticated'){
        userLoaded = true;
    }

    // const navigation = useNavigation();

    // Función para manejar el cierre de sesión
    const handleLogout = useCallback(() => {
        Alert.alert(
            "Cerrar sesión",
            "¿Estás seguro de que quieres cerrar sesión?",
            [
                {
                    text: "Cancelar",
                    style: "cancel"
                },
                {
                    text: "Sí", 
                    onPress: () => {
                        logout();  // Ejecuta la función de logout
                        // navigation.replace('LoginScreen');  // Redirige al Login o a la pantalla deseada
                    }
                }
            ]
        );
    }, [logout]);

    return(
        <Drawer.Navigator

            drawerContent={ (props) => <CustomDrawerContent {...props} /> }

            screenOptions = {{
                headerShown: false,
                drawerType:'slide',
                drawerActiveBackgroundColor: 'blue',
                drawerActiveTintColor: 'white',
                drawerItemStyle: {
                    borderRadius: 100,
                    paddingHorizontal: 20,
                },
            }}
        >
            {!userLoaded && (
                // <Drawer.Screen name="Iniciar Sesion" component={StackNavigator}/>
                <Drawer.Screen name="Iniciar Sesion" component={LoginScreen}/>
            )}
            {userLoaded && (
                <Drawer.Screen name="Principal"
                component={HomeScreen}
                />
            )}
            {userLoaded && (
                <Drawer.Screen name="ChequeoCamionesScreen"
                component={ChequeoCamionesScreen}
                />
            )}
            {userLoaded && (
                <Drawer.Screen name="Asignacion Automatica" 
                component={AsignacionAutomaticaScreen}
                />
            )}
            {userLoaded && (
                <Drawer.Screen name="Chequeo de Camiones" component={ChequeoCamionesScreen}/>
                )}
            {userLoaded && (
            <Drawer.Screen
                name="Cerrar Sesion"
                component={StackNavigator}
                listeners={{
                    drawerItemPress: () => {
                        handleLogout();  // Llama a la función de logout cuando se presiona
                    }
                }}
            />)}
        </Drawer.Navigator>
    );
}

const CustomDrawerContent = (props: DrawerContentComponentProps) => {
    return (
        <DrawerContentScrollView>
            <View
                style={{
                    height:200,
                    backgroundColor: 'grey',
                    margin: 30,
                    borderRadius:50,
                }}
            />
        <DrawerItemList { ...props} />
        <Text style={{alignContent:'center', alignItems:'center', alignSelf:'center'}}>Version 1.0</Text>
        </DrawerContentScrollView>
    )
}


