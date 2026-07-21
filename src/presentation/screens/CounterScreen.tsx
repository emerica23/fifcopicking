import React, { useState } from "react"
import { View, Text, StyleSheet } from "react-native"
import { PrimaryButton } from "../components";
import { Button } from "react-native-paper";


export const CounterScreen = () =>{
    const [contador, setContador] = useState(10);

    
    return(
        <View style={styles.container}>
            <Text style={styles.title}>{contador}</Text>
            {/* <PrimaryButton 
                label="Incrementar en 1"
                onPress={()=>setContador(contador + 1)}
                onLongPress={()=> setContador(0)}
            />
            
            <PrimaryButton 
                label="Derementar en 1"
                onPress={()=>setContador(contador - 1)}
                onLongPress={()=> setContador(0)}
            /> */}
            <Button
                onPress={()=>setContador(contador + 1)}
                onLongPress={()=> setContador(0)}
                mode='contained'
            >
                Incrementar
            </Button>
        </View>

    )
}


const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    title:{
        fontSize:80,
        textAlign:'center',
        color:'black',
        fontWeight:'300',
    }
})