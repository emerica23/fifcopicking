import React, { useEffect, useReducer, useState, useRef } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Checkbox, TextInput } from "react-native-paper";
import { MyIcon } from '../presentation/components/ui/MyIcon';
import { globalStyles } from '../presentation/theme/global.styles';
import { useCamionStore } from '../presentation/store/auth/camionStore';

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
  const actualizarCantidad = useCamionStore(state => state.actualizarCantidad);


  const updateCantidad = (newCantidad: string) => {

    const parsedCantidad = parseInt(newCantidad, 10);
    if (!isNaN(parsedCantidad)) {
      if (item.status === "Pendiente" && parsedCantidad < item.cantidad) {
        Alert.alert(
          'Confirmación',
          `La cantidad ingresada es menor. La cantidad actual es ${item.cantidad} y usted ingresó ${parsedCantidad}`,
          [
            { text: 'Cancelar', onPress: () => setCantidad(item.cantidad.toString()), style: 'cancel' },
            { text: 'Aceptar', onPress: () => setCantidad(newCantidad) }
          ]
        );
      }

      item.cantidadConfirmada = parsedCantidad;
      setCantidad(parsedCantidad.toString());
      handleUpdateCantidad(item.guia, parsedCantidad); // Corregido: item.guia en lugar de index.guia
    }
  };

  const handleAplicadoChange = () => {
    setAplicado(!aplicado);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.container}>
        <View flexDirection="column" style={{ alignItems: 'center' }}>
          <View flexDirection="row" alignItems="center" style={{ flex: 1 }}>
            <MyIcon name='radio-button-on' color={aplicado ? 'green' : item.color} />
            <TextInput
              ref={inputRef}
              style={{ ...globalStyles.input, width: 100, textAlign: 'right' }}
              keyboardType="number-pad"
              defaultValue={item.cantidad.toString()}
              value={cantidad}
              onChangeText={setCantidad}
              onBlur={() => {
                updateCantidad(cantidad);
                actualizarCantidad(item);
              }}
              editable={!aplicado && item.status === 'Pendiente'}
            />
            <View>
              <Text style={styles.cellGrde}>Bahía: {item.bahia}</Text>
              <Text style={styles.cellGrde}>Código: {item.codigoMaterial}</Text>
              <Text style={styles.cellExGrde}>{item.descripcion}</Text>
              <View>
              <Checkbox
                status={aplicado ? 'checked' : 'unchecked'}
                onPress={handleAplicadoChange}
                disabled={aplicado} // Desactiva el checkbox una vez aplicado
              />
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
  }
});

export default CustomRowCamiones;
