import React from 'react';
import {Image, View} from 'react-native';

export const Avatar = () => {
  return (
    <View
      style={{
        alignItems: 'center',
      }}>
      <Image
        source={require('../assets/avatar_640.png')}
        style={{
          resizeMode: 'cover',          
          width: 120,
          height: 120,
          marginBottom: 25,
          position:'relative',
          top:0,
          borderRadius:100
        }}
      />
    </View>
  );
};
