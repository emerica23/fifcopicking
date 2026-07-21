import {StackScreenProps} from '@react-navigation/stack';
import React, {useContext, useEffect} from 'react';
import {Text, View, FlatList, StyleSheet, TouchableOpacity} from 'react-native';
import {ProductsStackParams} from '../navigator/ProductsNavigator';
import Icon from 'react-native-vector-icons/Ionicons';
import {loginStyles} from '../theme/loginTheme';
import { ProductsContext } from '../../../context/ProductsContext';

interface Props
  extends StackScreenProps<ProductsStackParams, 'ProductsScreen'> {}

export const ProductsScreen = ({navigation}: Props) => {
  console.log('ProductsScreen.tsx');

  const {products, loadProducts, logOut} = useContext(ProductsContext);

  useEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity
          activeOpacity={0.8}
          style={loginStyles.buttonMed}
          onPress={() => navigation.navigate('LoginScreen')}>
          <Text style={loginStyles.buttonTextMed}>Salir</Text>
          <Icon name="log-out" size={30} />
        </TouchableOpacity>
      ),
      title: 'Fifco',
    });
  }, []);

  return (
    <View style={{flex: 1, marginVertical: 5}}>
      <FlatList
        data={products}
        keyExtractor={p => p._id}
        renderItem={({item}) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('ProductScreen', {
                id: item._id,
                name: item.nombre,
              })
            }>
            <Text style={styles.productId}>{item._id}</Text>
            <Text style={styles.productName}>{item.nombre}</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  productId: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'black',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderColor: 'rgba(0,0,0,0.5)',
    height: 30,
    marginTop: 5,
    marginLeft: 5,
    marginRight: 10,
  },
  productName: {fontSize: 15, paddingHorizontal: 5, marginLeft: 5},
  itemSeparator: {
    borderBottomWidth: 2,
    marginVertical: 5,
    borderBottomColor: 'rgba(217,14,3,0.8)',
  },
});
