import { StyleSheet } from "react-native";
import { styles } from "../../theme/appTheme";

export interface ThemeColors {
    primary: string;
    text: string;
    background: string;
    cardBackground: string;
    buttonTextColor: string;
  }
  
  export const colors: ThemeColors = {
    primary: "#5856D6",
    text: "white",
    background: "#F3F2F7",
    cardBackground: "white",
    buttonTextColor: "white",
  };
  
export const globalStyles = StyleSheet.create({
  container2: {
    flex: 1,
    margin: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  container: {
    flex:1, 
    justifyContent:'center',
    alignItems:'center',
    // padding: 16, 
    // paddingTop: 10, 
    backgroundColor: '#011b56',
    // height:450
  },
  header: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
    marginBottom: 10,
    marginLeft:10,
    width: 1,
  },
  centerContainer:{
      flex:1,
      justifyContent: 'center',
      alignItems:'center'
  },
  headerTextPeq: {
    fontWeight: 'bold',
    marginRight: 20,
    width: 50,
    color: 'white',
  },
  headerTextMed: {
    fontWeight: 'bold',
    marginRight: 20,
    width: 75,
    color: 'white',
    height:100
  },
  headerTextGrde: {
    fontWeight: 'bold',
    marginRight: 20,
    width: 100,
    color: 'white',
  },
  headerTextExGrde: {
    fontWeight: 'bold',
    marginRight: 20,
    width: 150,
    color: 'white',
  },
  title:{
      fontSize:80,
      fontWeight:'300',
      color:'black'
  },
  title2: {
      fontSize: 30,
      fontWeight: "bold",
      color: colors.text,
    },
    subTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: colors.text,
    },
  
  boton:{
      position:'absolute',
      margin:10,
      right:0,
      bottom:20,
      fontSize:30,
      color:'white'
  },
  fab:{
      position:'absolute',
      marginHorizontal:25,
      right:0,
      left:0,
      bottom:5,
      fontSize:20,
      color:'green',
      fontWeight:'bold',
      width: '94%',
      marginTop:20,
      alignItems:'center',
      justifyContent:'flex-end',
      alignContent:'center'
  },
  buttonText: {
    color: '#fff', // Color del texto del botón
    fontSize: 24,
    fontWeight: 'bold',
  },  
  fabC:{
    position: 'relative',
    marginTop:15,
    bottom: 20, // Ajusta la distancia del fondo de la pantalla
    alignSelf: 'center', // Centra horizontalmente
    backgroundColor: '#087AF3', // Color de fondo del botón
    borderRadius: 15, // Hace que el botón sea redondo
    width: 150,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // Sombra en Android
    shadowColor: '#000', // Sombra en iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3.5,
},
fabD:{
      position:'absolute',
      // alignSelf:'center',
      margin:5,
      right:35,
      bottom:15
  },
  fabI:{
      position:'absolute',
      margin:5,
      left:0,
      bottom:15
  },
  input: {
      height: 38,
      margin: 10,
      borderWidth: 2,      
      backgroundColor:'grey',
      padding: 10,
      borderColor: '#01a7e1',
      borderRadius: 10,
      color: colors.text,
      fontWeight:'bold'
      
    },
    mainContainer: {
      flex: 1,
      backgroundColor: colors.background,
    },
    globalMargin: {
      paddingHorizontal: 20,
      flex: 1,
    },
  
    btnPrimary: {
      backgroundColor: colors.primary,
      borderRadius: 10,
      padding: 10,
      alignItems: "center",
    },
    btnPrimaryText: {
      color: colors.text,
      fontSize: 16,
    },        
    cellPeq: {
      marginRight: 20,
      width: 50,
      color: 'white',
    },
    cellMed: {
      marginRight: 20,
      width: 75,
      color: 'white',
    },
    cellGrde: {
      marginRight: 20,
      width: 100,
      color: 'white',
    },
    cellExGrde: {
      marginRight: 20,
      width: 200,
      color: 'white',
    },
    botonTiquete: {
      flexDirection: 'row',
      borderWidth: 2,
      borderColor: 'silver',
      backgroundColor: '#01a7e1',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 100,
      textAlign: 'center',
      alignItems: 'center',
      color: 'white',
      width: 200,
    },
    botonCerrar: {
      flexDirection: 'row',
      borderWidth: 2,
      borderColor: 'silver',
      backgroundColor: '#01a7e1',
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 100,
      textAlign: 'center',
      alignItems: 'center',
      color: 'white',
      width: 120,
      marginTop: 10,
    },
    background: {
      flex: 1,
      justifyContent: 'center',
      resizeMode:"stretch"
    },
    row: {
      flexDirection: 'row',
      marginBottom: 5,
    }  
})