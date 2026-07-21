import React, { useState } from "react"
import { View, Text} from "react-native"
import { globalStyles } from "../theme/global.styles";

import Icon from 'react-native-vector-icons/Ionicons';

import { FAB } from "react-native-paper";

export const CounterM3Screen = () =>{

    const [contador, setContador] = useState(10);

    
    return(
        <View style={globalStyles.centerContainer}>
            <Text style={globalStyles.title}>{contador}</Text>
            <Icon name='accessibility-outline' size ={25}/>
        <FAB
            style={globalStyles.fab}
            onPress={()=>{setContador(contador+1)}}
            onLongPress={()=> {setContador(0)}}
            // label="+1"
            icon="add"
        />
        </View>
    )
}

