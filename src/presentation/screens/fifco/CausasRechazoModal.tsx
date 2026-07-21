import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  Button,
  StyleSheet,
} from 'react-native';

interface CausasRechazoModalProps {
  visible: boolean;
  causasRechazo: Array<{ ID: number; IDCAUSA: string; DESCRIPCION: string }>;
  tiquete: string;
  codigoProducto: string;
  bahia: number;
  onClose: () => void;
  handleSelectCausa: (
    idCausa: string,
    descripcion: string,
    tiquete: string,
    codigoProducto: string,
    bahia: number
  ) => void;
}

const CausasRechazoModal: React.FC<CausasRechazoModalProps> = ({
  visible,
  causasRechazo,
  tiquete,
  codigoProducto,
  bahia,
  onClose,
  handleSelectCausa,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalContainer}>
        <FlatList
          data={causasRechazo || []} // Lista de causas
          keyExtractor={(item) => item.ID.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.option}
              onPress={() =>
                handleSelectCausa(
                  item.IDCAUSA,
                  item.DESCRIPCION,
                  tiquete, // Cambia esto por el valor correcto de guía
                  codigoProducto,
                  bahia
                )
              }
            >
              <Text>{item.DESCRIPCION | ''}</Text>
            </TouchableOpacity>
          )}
        />
        <Button onPress={onClose}>Cerrar</Button>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  option: {
    padding: 10,
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 5,
  },
});

export default CausasRechazoModal;
