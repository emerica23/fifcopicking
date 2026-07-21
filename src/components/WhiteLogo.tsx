import React from 'react';
import {Image, View} from 'react-native';

export const WhiteLogo = () => {
  return (
    <View
      style={{
        alignItems: 'center',
      }}>
      <Image
        source={require('../assets/fifco-logo.jpg')}
        style={{
          flex:1,
          resizeMode:'cover',
          width: 300,
          height: 90,
          position:'absolute',
          bottom:5                             
        }}
      />
    </View>
  );
};
