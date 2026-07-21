import React from 'react';
import {Image, View} from 'react-native';

export const SmallLogo = () => {
  return (
    <View
      style={{
        alignItems: 'center',
      }}>
      <Image
        source={require('../assets/vical-logo-03.png')}
        style={{
          top: 20,
          width: 150,
          height: 50,
        }}
      />
    </View>
  );
};
