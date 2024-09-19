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
