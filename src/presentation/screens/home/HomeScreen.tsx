import React, { useEffect } from 'react';
import { type NavigationProp, useNavigation, DrawerActions } from '@react-navigation/native';

import { Button, Icon, Layout, Text } from '@ui-kitten/components';
import { useAuthStore } from '../../store/auth/useAuthStore';
import { Image, Pressable, StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { solicitaGuias } from '../../../actions/products/solicita-guia';
import { RootStackParams } from '../../navigation/StackNavigator';

export const HomeScreen = () => {

  const { logout } = useAuthStore();
  
  const navigation = useNavigation<NavigationProp<RootStackParams>>();

  useEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Pressable onPress={ ()=> navigation.dispatch(DrawerActions.toggleDrawer) }>
          <Text>Menu</Text>
        </Pressable>
      )
    })
  }, [])
    
  const getGuias = async () => {
    const guias = await solicitaGuias();
    console.log("Resultado action products solicita-guia:", guias);
    return guias;
  }
  
  //getGuias();
  
  return (
    <Layout style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <Image source={require('../../../assets/FifcoLogo.png')} style={styles.logo}/>
        <Image source={require('../../../assets/BannerFifco.png')} style={styles.banner}/>

      <Text> HomeScreen </Text>
      <Button
        accessoryLeft={<Icon name="log-out-outline"/>}
        onPress={logout}
      >Cerrar Sesion
      </Button>      
      {/* <Layout>
        <Text>
          getGuias();
        </Text>
      </Layout> */}
    </Layout>
  )
}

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
    height:100,
    width:300,
    marginVertical:10
  },
  banner:{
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

