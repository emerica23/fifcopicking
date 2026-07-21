import {StackScreenProps} from '@react-navigation/stack';
import React, {useContext, useEffect, useState, useReducer} from 'react';
import {
  Text,
  TextInput,
  View,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  TouchableOpacity,
  Keyboard,
  Modal,
  SectionList,
  ScrollView
} from 'react-native';
import { Button } from "react-native-paper";
import { useTiqueteStore } from '../store/tiquete-store';
import { AuthState } from '../context/authReducer';
import { AuthContext } from '../context/AuthContext';

const authInitialState: AuthState = {
  status: 'checking',
  token: null,
  estado: null,
  user: null,
  errorMessage: '',
  onLine: 'offline',
};

const Props = {
  something: String
}

const exampleData = [
  { id: '1', beneficiario: 'Juan Perez', identificacion: '1005200565', regalia: '84005854' },
  { id: '2', beneficiario: 'Maria Lopez', identificacion: '301960488', regalia: '84005855' },
  { id: '3', beneficiario: 'Carlos Sanchez', identificacion: '509520371', regalia: '84005856' },
  { id: '4', beneficiario: 'Manuel Guzman', identificacion: '409530371', regalia: '84005857' },
  { id: '5', beneficiario: 'Ester Corrales', identificacion: '709410371', regalia: '84005858' },
  { id: '6', beneficiario: 'Luis Ramirez', identificacion: '809590371', regalia: '84005859' },
  { id: '7', beneficiario: 'Esteban Mejia', identificacion: '209550371', regalia: '84005860' },
  { id: '8', beneficiario: 'Santigo Alvarado', identificacion: '309540371', regalia: '84005861' },
  { id: '9', beneficiario: 'Emanuel Rojas', identificacion: '709590371', regalia: '84005862' },
  { id: '10', beneficiario: 'Ligia Villalobos', identificacion: '109570371', regalia: '8400586' },
];

const productosData = [
  { id: '1', codigo: '50450', descripcion: 'Producto A', cantidad: 4 },
  { id: '2', codigo: '50451', descripcion: 'Producto B', cantidad: 5 },
  { id: '3', codigo: '50452', descripcion: 'Producto C', cantidad: 6 },
  { id: '4', codigo: '50453', descripcion: 'Producto D', cantidad: 7 },
  { id: '5', codigo: '50454', descripcion: 'Producto E', cantidad: 8 },
  { id: '6', codigo: '50455', descripcion: 'Producto F', cantidad: 9 },
];

const Item = ({ beneficiario, identificacion, regalia, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <View style={styles.row}>
      <Text style={styles.cell}>{beneficiario}</Text>
      <Text style={styles.cell}>{identificacion}</Text>
      <Text style={styles.cell}>{regalia}</Text>
    </View>
  </TouchableOpacity>
);

const Producto = ({ codigo, descripcion, cantidad }) => (
  <View style={styles.row}>
    <Text style={styles.cell}>{codigo}</Text>
    <Text style={styles.cell}>{descripcion}</Text>
    <TextInput style={styles.cellinput} keyboardType='numeric'>
      {cantidad}
    </TextInput>
  </View>
);

export const RegaliasScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemPress = (item) => {
    setSelectedItem(item);
    setModalVisible(true);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#003399' }}
    >
      <View style={styles.logoContainer}>
        <Image source={require('../../../assets/FifcoLogo.png')} style={styles.logo} />
      </View>
      <View style={styles.container}>
        <Text style={styles.title}>Formulario de Regalias</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Digite el número de Regalia o Cédula</Text>
          <TextInput maxLength={20} autoFocus={true} keyboardType="number-pad" style={styles.input} />
        </View>
        <Button
          mode="contained"
          onPress={() => Alert.alert('Buscar')}
          style={styles.button}
        >
          Buscar
        </Button>

        <SectionList
          sections={[{ title: "Regalias", data: exampleData }]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              beneficiario={item.beneficiario}
              identificacion={item.identificacion}
              regalia={item.regalia}
              onPress={() => handleItemPress(item)}
            />
          )}
          renderSectionHeader={() => (
            <View style={styles.header}>
              <Text style={[styles.cell, styles.headerText]}>Beneficiario</Text>
              <Text style={[styles.cell, styles.headerText]}>Identificación</Text>
              <Text style={[styles.cell, styles.headerText]}>Regalía</Text>
            </View>
          )}
          stickySectionHeadersEnabled
          contentContainerStyle={{ paddingBottom: 20 }}
        />

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(!modalVisible)}
        >
          <View style={styles.modalView}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
              <Text style={styles.modalText}>Beneficiario: {selectedItem?.beneficiario}</Text>
              <Text style={styles.modalText}>Regalía: {selectedItem?.regalia}</Text>
              <Text style={styles.modalText}>Materiales</Text>
              <SectionList
                style={{width:300}}
                sections={[{ title: "Productos", data: productosData }]}
                keyExtractor={(item ) => item.id}
                renderItem={({ item }) => (
                  <Producto
                    codigo={item.codigo}
                    descripcion={item.descripcion}
                    cantidad={item.cantidad}
                  />
                )}
                renderSectionHeader={() => (
                  <View style={styles.header}>
                    <Text style={[styles.cell, styles.headerText]}>Código</Text>
                    <Text style={[styles.cell, styles.headerText]}>Descripción</Text>
                    <Text style={[styles.cell, styles.headerText]}>Cantidad</Text>
                  </View>
                )}
                stickySectionHeadersEnabled
                contentContainerStyle={{ paddingBottom: 20 }}
              />
            </ScrollView>
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={() => setModalVisible(!modalVisible)}
                style={styles.modalButtonProcesar}
              >
                Procesar
              </Button>
              <Button
                mode="contained"
                onPress={() => setModalVisible(!modalVisible)}
                style={styles.modalButton}
              >
                Cerrar
            </Button>
            </View>
          </View>
        </Modal>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  logo: {
    width: 400,
    height: 100,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 10,
    borderRadius: 10,
    borderColor: 'blue',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#fff',
  },
  input: {
    backgroundColor: '#fff',
    padding: 2,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 16,
    width: 200,
    alignSelf: 'center',
  },
  button: {
    marginTop: 2,
    padding: 2,
    marginBottom:10,
    backgroundColor: '#0066FF',
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 5,
  },  
  modalButtonProcesar: {
    flex: 1,
    marginHorizontal: 5,    
    backgroundColor:'green'   
  },    
  logText: {
    marginTop: 5,
    fontSize: 16,
    textAlign: 'center',
    color: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#0066FF',
    padding: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },  
  headerText: {
    fontWeight: 'bold',
    color: '#fff',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  cell: {
    flex: 1,
    textAlign: 'center',
  },
  cellinput: {
    backgroundColor: '#fff',
    padding: 2,
    borderRadius: 10,
    textAlign: 'center',
    fontSize: 16,
    width: 100,
    alignSelf: 'center',
  },
  modalView: {
    flexGrow:1,
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },      
});

export default AsignacionAutomaticaScreen

