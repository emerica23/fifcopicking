import { Icon, useTheme } from '@ui-kitten/components';
import React from 'react';
import { StyleSheet } from 'react-native';

interface Props{
    name: string;
    color?: string;
    white?: boolean;
}

export const MyIcon = ({name, color, white = false}: Props) => {
    const theme = useTheme();
    if (white){
        color = theme['color-info-100'];
    } else if ( !color){
        color = theme['text-basic-color'];
    } else {
        // color = theme[color] ?? theme['text-basic-color'];
        color = color;
    }

    return <Icon name={name} fill={color} style={style.icon} />              
}

const style = StyleSheet.create({
    icon:{
        width:32,
        height:32,
        marginRight:10,
    },
    
});
