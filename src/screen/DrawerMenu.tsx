// Copyright (c) Microsoft.
// Licensed under the MIT license.

import React, {FC} from 'react';
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  View,
  ImageSourcePropType,
} from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
  DrawerContentComponentProps,
} from '@react-navigation/drawer';
import {StackScreenProps} from '@react-navigation/stack';
// import * as MicrosoftGraph from '@microsoft/microsoft-graph-types';

import {AuthContext} from '../auth/AuthContext';
// import { AuthManager } from '../auth/AuthManager';
import {UserContext} from '../UserContext';
import {StackParamList} from '../App';
import { colors } from '../src/utils/colors';
import { HomeScreen } from '../src/screen/HomeScreen';
import RegaliasScreen from '../src/screen/RegaliasScreen';
// import noProfilePic from './assets/no-profile-pic.png';
import { AuthManager } from '../auth/AuthManager';

const Drawer = createDrawerNavigator();

type CustomDrawerContentProps = DrawerContentComponentProps & {
  userName: string;
  userEmail: string;
  userPhoto: ImageSourcePropType;
  signOut: () => void;
};

type DrawerMenuProps = StackScreenProps<StackParamList, 'Main'>;

const CustomDrawerContent: FC<CustomDrawerContentProps> = props => {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.profileView}>
        <Image
          source={props.userPhoto}
          resizeMode="contain"
          style={styles.profilePhoto}
        />
        <Text style={styles.profileUserName}>{props.userName}</Text>
        <Text style={styles.profileEmail}>{props.userEmail}</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem label="Cerrar sesion" onPress={props.signOut} />
    </DrawerContentScrollView>
  );
};

export default class DrawerMenuContent extends React.Component<DrawerMenuProps> {
  static contextType = AuthContext;
  context!: React.ContextType<typeof AuthContext>;

  state = {
    // TEMPORARY
    userLoading: true,
    userFirstName: 'Adele',
    userFullName: 'Adele Vance',
    userEmail: 'adelev@contoso.com',
    userTimeZone: 'UTC',
    userPhoto: require('../images/no-profile-pic.png'),
  };

  _signOut = async () => {
    this.context.signOut();
  };

  async componentDidMount() {
    this.props.navigation.setOptions({
      headerShown: false,
      animationEnabled: false,
    });

    try {
      // Get the signed-in user from Graph
      // const user: MicrosoftGraph.User = await GraphManager.getUserAsync();
      const user = await AuthManager.signInAsync();
      // Update UI with display name and email
      console.log('USER:', user.accessToken);
      this.setState({
        userLoading: false,
        // userFirstName: user.givenName!,
        // userFullName: user.displayName!,
        // userEmail: user.mail! || user.userPrincipalName!,
        // userTimeZone: user.mailboxSettings?.timeZone!,
      });
    } catch (error) {
      Alert.alert(
        'Error getting user',
        JSON.stringify(error),
        [
          {
            text: 'OK',
          },
        ],
        {cancelable: false},
      );
    }
  }

  render() {
    const userLoaded = !this.state.userLoading;

    return (
      <UserContext.Provider value={this.state}>
        <Drawer.Navigator
          initialRouteName="Home"
          screenOptions={{
            drawerType: 'front',
            headerShown: true,
            headerStyle: {
              backgroundColor: colors.fifco,
            },
            headerTintColor: 'white',
          }}
          // eslint-disable-next-line react/no-unstable-nested-components
          drawerContent={props => (
            <CustomDrawerContent
              {...props}
              userName={this.state.userFullName}
              userEmail={this.state.userEmail}
              userPhoto={this.state.userPhoto}
              signOut={this._signOut}
            />
          )}>
          <Drawer.Screen
            name="Home"
            component={HomeScreen}
            options={{drawerLabel: 'Home', headerTitle: 'Bienvenido'}}
          />
          {userLoaded && (
            <Drawer.Screen
              name="Regalias"
              component={RegaliasScreen}
              options={{drawerLabel: 'Regalias'}}
            />
          )}
        </Drawer.Navigator>
      </UserContext.Provider>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileView: {
    alignItems: 'center',
    padding: 10,
  },
  profilePhoto: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileUserName: {
    fontWeight: '700',
  },
  profileEmail: {
    fontWeight: '200',
    fontSize: 10,
  },
});
