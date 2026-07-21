import { Layout, Spinner } from '@ui-kitten/components';
import React from 'react';
import { Text, View } from 'react-native';

export const LoadingScreen = () => {
    return (
      // eslint-disable-next-line react-native/no-inline-styles
      <Layout style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <Spinner status='primary' size='large'/>
      </Layout>
    )
}
