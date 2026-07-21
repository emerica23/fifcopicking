import React from 'react';
import {Image, View} from 'react-native';

export const BackGround = () => {
  return (
    <View
      style={{
        position: 'absolute',
        backgroundColor: 'white',
        top: -350,
        width: 1000,
        height: 1200,
        transform: [{rotate: '-70deg'}],        
      }}>
      <Image
        source={require('../assets/fifco-logo.jpg')}
        style={{
          flex:1,
          resizeMode:'cover',
          width: 300,
          height: 90,
          position:'absolute',
          bottom:70                             
        }}
      />
      </View>
  );
};
