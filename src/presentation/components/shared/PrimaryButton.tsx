import React, { useState } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"

interface Props{
    label:string;
    onPress?: () => void;
    onLongPress?: () => void;
}

export const PrimaryButton =({label,onPress,onLongPress}:Props) =>{
    const [contador, setContador] = useState(10);

    return(
        <View>
            <Pressable 
                onPress={ () => onPress && onPress()}
                onLongPress={ () => onLongPress && onLongPress()}
                style={ ({pressed}) => [
                    styles.button,
                    pressed && styles.buttonPressed
                ]}
            >
                <Text style={{color:'white'}}>{label}</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    button:{
        backgroundColor: '#5856D6',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius:10,
        color:'black'
    },
    buttonPressed:{
        backgroundColor:'#4746AB'
    }
})