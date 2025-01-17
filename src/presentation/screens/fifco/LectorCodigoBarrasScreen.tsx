// GuiasScreen.tsx
import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, Keyboard, Alert, TextInput } from 'react-native';
// import { useStore } from './store';
// import { useTiqueteStore } from './storeTiquete';
import { useTarimaCbStore } from './storeTarimasCb';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { StorageAdapter } from '../../../config/adapters/storage-adapter';

type RootStackParamList = {
  DetallesTiquetesCb: { data: any[] };
};

type Props = NativeStackScreenProps<RootStackParamList, 'DetallesTiquetesCb'>;

const LectorCodigoBarrasScreen: React.FC<Props> = ({ navigation }) => {
  const { data, mensaje, fetchData } = useTarimaCbStore();
  // const { fetchData } = useTarimaCbStore();
  const [loading, setLoading] = useState(false);
  const [nomUsuario, setNomUsuario] = useState<string>('');
  const [textValue, setTextValue] = useState('');
  const [nuevoMensaje, setNuevoMensaje] = useState(''); // Nuevo estado para mensaje
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const cargarDatosUsuario = async () => {
      const usuario = await StorageAdapter.getItem('userId');
      setNomUsuario(usuario || '');

    };
    cargarDatosUsuario();
    const cargarDatos = async () =>{
      if (submitted){
        await showProductos(textValue.trim());
        setSubmitted(false);
      }
    }
    cargarDatos();
    
  }, [submitted, showProductos]);

  const showProductos = async (guia: string) => {
    setLoading(true);
    try {
      // Llama al fetchData y obtén el mensaje y los datos
      // const { mensaje, data: datosRespuesta } = await fetchData(nomUsuario, guia);


      const {mensaje:cosa1, data:cosa2} = await fetchData(nomUsuario, guia);

      setNuevoMensaje(mensaje); // Guarda el mensaje
      if (!cosa2 || cosa2.length === 0) {
        Alert.alert('Error', mensaje || 'No se encontraron datos para este tiquete.');
        return;
      }
      else if(cosa1==='Este tiquete ya está asignado'){
        Alert.alert(cosa1, `Asignado a : ${cosa2[0].ENAME}`);
        setTextValue('');
      }
      else{
        console.log('DATA', cosa2);
        // navigation.navigate('DetallesTiquetesCb', {
        //   guia: cosa2[0].GUIA,
        //   nomUsuario: nomUsuario,
        //   camion: cosa2[0].CAMION,
        //   total: cosa2[0].CANTIDADCONFIRMADA,
        //   zona: cosa2[0].ZONA
        // });  
        navigation.navigate('DetallesTiquetesCb', {
          data:cosa2,
        });  

      }
    } catch (error) {
      // Alert.alert('Error', 'Ocurrió un error al procesar la solicitud.');
      setNuevoMensaje(error);
      console.error("Error",error);
    } finally {
      setLoading(false);
    }
  };

  const onSearch = async () => {
    Keyboard.dismiss();
    if (textValue.trim()) {
      setSubmitted(true);
      // await showProductos(textValue.trim());
    } else {
      Alert.alert('Error', 'Debe ingresar un número de tiquete!');
    }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#ffffff" />
      ) : (
        <View style={styles.globalMargin}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            {/* Componente de código de barras */}
          </View>
          <View style={styles.codigoBarrasInput}>
            <Text style={styles.label}>Código de barras:</Text>
            <TextInput
              keyboardType="numeric"
              style={{ fontSize: 20, textAlign: 'center' }}
              maxLength={15}
              autoFocus
              autoCapitalize="none"
              autoCorrect={false}
              value={textValue}
              onChangeText={setTextValue}
              onSubmitEditing={onSearch}
            />
          </View>
          {nuevoMensaje ? <Text style={{ color: 'red', textAlign: 'center' }}>{nuevoMensaje}</Text> : null}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'blue',
    backgroundColor:'white',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color:'black',
  },
  texto: {
    fontSize: 15,
    color:'black',
  },
  noDataText: {
    fontSize: 16,
    color: 'gray',
    textAlign: 'center',
    marginTop: 20,
  },
  textInput: {
    marginTop: 10,
    fontSize: 18,
    borderRadius: 30,
    borderWidth: 2,
    margin: 12,
  },
  codigoBarrasInput: {
    fontSize: 18,
    height: 200,
    alignItems: 'center',
    borderRadius: 30,
    borderWidth: 2,
    marginTop: 10,
    marginBottom: 30,
  },
  label: {
    color: 'blue',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
    textAlign: 'center',
  },

});

export default LectorCodigoBarrasScreen;

