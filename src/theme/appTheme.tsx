import {StyleSheet} from 'react-native';

export const colores = {
  primary: 'red',
  second: '#5856D6',
};

export const styles = StyleSheet.create({
  globalMargin: {
    marginTop: 5,
    marginHorizontal: 10,
  },
  title: {
    fontSize: 30,
    marginBottom: 10,
  },
  titleToComponent: {
    fontSize: 20,
    marginBottom: 10,
  },
  small_title: {
    fontSize: 20,
    marginBottom: 10,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 10,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 100,
  },
  menuContainer: {
    marginVertical: 30,
    marginHorizontal: 50,
    alignItems: 'baseline',
  },
  menuBoton: {
    marginVertical: 10,
  },
  menuTexto: {
    fontSize: 20,
  },
  label: {
    color: 'black',
    fontSize: 20,
    marginTop: 5,
  },
  labelRed: {
    color: 'red',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 2,
    marginHorizontal: 5,
  },
  labelItem: {
    color: 'black',
    fontSize: 15,
    marginTop: 1,
    marginHorizontal: 10,
  },
  labelItemEntrada: {
    color: 'black',
    fontSize: 15,
    marginTop: 1,
    marginHorizontal: 30,
    textAlign: 'center',
  },
  inputField: {
    color: 'red',
    fontSize: 20,
  },
  inputFieldsIOS: {
    borderBottomColor: 'red',
    borderBottomWidth: 2,
    paddingBottom: 4,
  },
  buttonContainer: {
    alignItems: 'baseline',
    // alignItems: 'center',
    marginTop: 4,
  },
  button: {
    borderWidth: 2,
    borderColor: 'silver',
    backgroundColor: 'red',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 100,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontSize: 14,
  },
  mainContainer: {
    alignItems: 'flex-end',
    marginTop: 10,
  },
});
