import React from 'react';
import { View, Button, Image, StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { Text } from '@ui-kitten/components';

// HomeScreen es parte del StackNavigator
export const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (    
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <View>
        <Image source={require('../../../assets/FifcoLogo.png')} style={styles.logo}/>
        <Image source={require('../../../assets/BannerFifco.png')} style={styles.banner}/>
        <Text style={{alignSelf:'center'}} category='h1'>Bienvenido!</Text>

      </View>      
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formContainer:{
    marginTop:20,
  },
  logo:{
    alignSelf:'center',
    height:100,
    width:300,
    marginVertical:10
  },
  banner:{
      alignSelf:'center',
      height:240,
      width:450,
      marginVertical:20
  },
  title:{
      fontSize:36,
      fontFamily: 'Arial',
      color:colors.primary
  },
  description:{
      fontSize:18,
      paddingHorizontal:20,
      textAlign:'center',
      color:colors.secondary,
      fontFamily: 'Arial',
      marginVertical:10
  },
  buttonContainer:{
      marginTop:10,
      flexDirection:'row',
      borderWidth:1,
      borderColor:colors.primary,
      width:"80%",
      height:60,
      borderRadius:98
  },
  loginButtonWrapper:{
      justifyContent:'center',
      alignItems:'center',
      width:'100%',
      backgroundColor:colors.fifco,
      borderRadius:100
  },
  loginButtonText:{
      color:colors.white,
      fontSize:18,
      fontFamily:'Arial',
      fontWeight:'bold'
  },
  microsoft365Image:{
    height:20,
    width:20,
    padding:20,
    marginRight:20
  }
});

