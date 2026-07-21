/**
 * @format
 */
import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import {name as appName} from './app.json';
// import { ProductsApp } from './src/ProductsApp';
import { App } from './App';

// AppRegistry.registerComponent(appName, () => ProductsApp);
AppRegistry.registerComponent(appName, () => App);
