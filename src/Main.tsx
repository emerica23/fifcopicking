import { NavigationContainer } from "@react-navigation/native"
import { BottomTabNavigator } from "./presentation/Navigators/BottomTabNavigator"
import React from "react"
import { ModalidadLoginScreen } from "./screens/ModalidadLoginScreen"

export const Main = () =>{
    return (
        <NavigationContainer>
            {/* <BottomTabNavigator /> */}
            <ModalidadLoginScreen/>
        </NavigationContainer>
    )
}


