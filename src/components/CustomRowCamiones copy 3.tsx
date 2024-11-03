import React, { useEffect, useReducer, useState, useRef } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { TextInput } from "react-native-paper";
import { MyIcon } from '../presentation/components/ui/MyIcon';
import { globalStyles } from '../presentation/theme/global.styles';
import { useCamionStore } from '../presentation/store/auth/camionStore';
import { CheckBox } from '@ui-kitten/components';
import { useShallow } from 'zustand/react/shallow';

interface DetalleItem {
  id: string;
  codigoMaterial: string;
  guia: string;
  color: string;
  cantidad: number;
  descripcion: string;
  status: string;
  bahia: string;
  cantidadConfirmada: number;
}

interface CustomRowProps {
  item: DetalleItem;
  index: number;
  handleUpdateCantidad: (guia: string, nuevaCantidad: number) => void;
}

const CustomRowCamiones: React.FC<CustomRowProps> = ({ item, index, handleUpdateCantidad }) => {
  const [cantidad, setCantidad] = useState(item.cantidadConfirmada?.toString() || item.cantidad.toString());
  const [aplicado, setAplicado] = useState(false); // Estado para controlar si el campo es editable
  const [color, setColor] = useState('yellow');
  const inputRef = useRef(null);
  const actualizarCantidad = useCamionStore( useShallow (state => state.actualizarCantidad));
  const actualizarEstado = useCamionStore( useShallow (statte => statte.actualizarEstado));

  const onCheckedChange = () => {
    if (item.status === "Pendiente") {
      Alert.alert(
        'Confirmación',
        `Confirmar chequeo del producto Codigo: ${item.codigoMaterial} Descripcion: ${item.descripcion} Cantidad: ${item.cantidadConfirmada}`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Aceptar', onPress: () => {
            setAplicado(true);
            handleAplicadoChange(); // Llama al método cuando cambia el estado        
          }}
        ]
      );
    }else if (item.status === 'Aprobado'){
      setAplicado(true);
    }
  };

    
  const updateCantidad = (newCantidad: string) => {

    const parsedCantidad = parseInt(newCantidad, 10);
    if (!isNaN(parsedCantidad)) {
      if (item.status === "Pendiente" && parsedCantidad < item.cantidad) {
        Alert.alert(
          'Confirmación',
          `La cantidad ingresada es menor. La cantidad actual es ${item.cantidad} y usted ingresó ${parsedCantidad}`,
          [
            { text: 'Cancelar', onPress: () => setCantidad(item.cantidad.toString()), style: 'cancel' },
            { text: 'Aceptar', onPress: () => {
                item.cantidadConfirmada = parsedCantidad;
                actualizarCantidad(item, parsedCantidad);
                // setCantidad(newCantidad);
            }}
          ]
        );
      }else{
        actualizarCantidad(item, parsedCantidad);
      }
    }
  };

  const handleAplicadoChange = () => {
    setAplicado(!aplicado);
    actualizarEstado(item);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <View flexDirection="column" style={{ alignItems: 'center' }}>
          <View flexDirection="row" alignItems="center" style={{ flex: 1 }}>
            <MyIcon name={aplicado ? 'checkmark-square-outline' : 'alert-triangle-outline'} color={aplicado ? 'green' : item.color} />
            {/* <MyIcon name='radio-button-on' color={aplicado ? 'green' : item.color} /> */}
            <TextInput
              ref={inputRef}
              style={{ ...globalStyles.input, width: 100, textAlign: 'right' }}
              keyboardType="number-pad"
              defaultValue={item.cantidad.toString()}
              value={cantidad}
              onChangeText={setCantidad}
              onBlur={() => {
                updateCantidad(cantidad);
              }}
              editable={!aplicado && item.status === 'Pendiente'}
            />
            <View>
              <Text style={styles.cellGrde}>Bahía: {item.bahia}</Text>
              <Text style={styles.cellGrde}>Código: {item.codigoMaterial}</Text>
              <Text style={styles.cellExGrde}>{item.descripcion}</Text>
              <View>
              <CheckBox
                checked={aplicado}
                disabled={aplicado}
                onChange={onCheckedChange}
                style={styles.checkbox}              
              >                
              </CheckBox>
              </View>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 5, paddingTop: 5, backgroundColor: '#011b56' },
  cellGrde: {
    marginRight: 20,
    width: 100,
    color: 'white'
  },
  cellExGrde: {
    marginRight: 20,
    width: 200,
    color: 'white'
  },
  checkboxLabel: {
    color: 'white',
    marginLeft: 8
  },
  checkbox: {
    margin: 8,
    backgroundColor:'grey',
    width:20,
  },
  label: {
    color: 'white',
    marginLeft: 8,
  },  
});

export default CustomRowCamiones;
