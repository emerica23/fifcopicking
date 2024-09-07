import { NavigationContainer } from "@react-navigation/native"
import { BottomTabNavigator } from "../src/presentation/navigators/BottomTabNavigator"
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


