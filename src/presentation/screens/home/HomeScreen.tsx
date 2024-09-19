<<<<<<< HEAD
import React from 'react';
import { Button, Layout, Text } from '@ui-kitten/components';
import { Icon } from 'react-native-paper';

export const HomeScreen = () => {
    return (
      <Layout style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <Text> HomeScreen </Text>
        {/* <Icon name="facebook"/> */}
        <Button
          accessoryLeft={<Icon name="facebook"/>}
        >Cerrar Sesion</Button>
      </Layout>
    )
}
=======
import React from "react"
import { Text, View } from "react-native"
import { styles } from "../../../config/app-theme"

export const HomeScreen = () =>{
    return (
        <View style={styles.container}>
            <Text>HomeScreen</Text>
        </View>
    )
}
>>>>>>> 250242813a4531d375cd0e23b8efffb7db778c27
