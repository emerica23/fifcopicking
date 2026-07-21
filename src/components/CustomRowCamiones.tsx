import React, { useEffect, useState, useRef } from 'react';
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
  const [aplicado, setAplicado] = useState(item.status === 'Aprobado');
  const inputRef = useRef(null);
  
  const actualizarCantidad = useCamionStore(useShallow(state => state.actualizarCantidad));
  const actualizarEstado = useCamionStore(useShallow(state => state.actualizarEstado));

  useEffect(() => {
    setAplicado(item.status === 'Aprobado');
  }, [item.status]);

  const onCheckedChange = () => {
    if (item.status !== 'Pendiente') return; // Solo activar si el estado es Pendiente
    Alert.alert(
      'Confirmación',
      `Confirmar chequeo del producto Codigo: ${item.codigoMaterial} Descripcion: ${item.descripcion} Cantidad: ${item.cantidadConfirmada}`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Aceptar',
          onPress: () => {
            setAplicado(true);
            handleAplicadoChange();
          },
        },
      ]
    );
  };

  const updateCantidad = (newCantidad: string) => {
    const parsedCantidad = newCantidad;
    if (isNaN(parsedCantidad)) return;

    if (parsedCantidad < item.cantidad && item.status === 'Pendiente') {
      Alert.alert(
        'Confirmación',
        `La cantidad ingresada (${parsedCantidad}) es menor que la original (${item.cantidad})`,
        [
          { text: 'Cancelar', style: 'cancel' },
          { text: 'Aceptar', onPress: () => {
              item.cantidadConfirmada = parsedCantidad;
              actualizarCantidad(item, parsedCantidad);
          }}         
        ]
      );
    } else {
      handleUpdateCantidad(item.guia, parsedCantidad);
      actualizarCantidad(item, parsedCantidad);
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
            <TextInput
              ref={inputRef}
              style={{ ...globalStyles.input, width: 80, textAlign: 'right' }}
              keyboardType="number-pad"
              defaultValue={item.cantidad.toString()}
              value={cantidad}
              onChangeText={setCantidad}
              onBlur={() => updateCantidad(cantidad)}
              editable={!aplicado && item.status === 'Pendiente'}
            />
            <CheckBox
              checked={aplicado}
              disabled={aplicado}
              onChange={onCheckedChange}
              style={styles.checkbox}
            />
            <View>
              <Text style={styles.cellExGrde}>Código: {item.codigoMaterial}</Text>
              <Text style={styles.cellExGrde}>{item.descripcion}</Text>
            </View>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 5, backgroundColor: '#011b56' },
  cellExGrde: {
    marginRight: 20,
    width: 250,
    color: 'white',
    fontSize: 18,
  },
  checkbox: {
    margin: 8,
    backgroundColor: 'grey',
    width: 20,
  },
});

export default CustomRowCamiones;
