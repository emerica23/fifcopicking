import React, { useState,useRef } from 'react';
import { TextInput, View } from 'react-native';

export const EntradaValores = () => {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const handleFocus = () => {
    // Selecciona todo el contenido del TextInput
    // Esto se puede hacer utilizando la propiedad ref del TextInput
    // y llamando al método .selectAll()
    inputRef.current && inputRef.current.focus();
  };

  return (
    <View>
      <TextInput
        ref={inputRef}
        value={inputValue}
        onChangeText={text => setInputValue(text)}
        onFocus={handleFocus}
      />
    </View>
  );
};

