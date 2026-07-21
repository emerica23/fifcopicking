import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {userSelector} from '../Redux/Features/Users/UserSlice';
import {useAppSelector} from '../Redux/Hooks';
import {AuthStackNavigator, AuthStackParams} from './Authorization/AuthStackNavigator';
import {DrawerNavigator, RootDrawerParams} from './Drawer/DrawerNavigator';
import {NestedNavigator} from './NavigationRoutes';

export type MainNavigatorStackParams = {
  Auth: NestedNavigator<AuthStackParams> | undefined;
  Drawer: NestedNavigator<RootDrawerParams> | undefined;
};

export const MainNavigator = () => {
  const {status} = useAppSelector(userSelector);

  const isAuthUser = status === 'Success';

  const MainStack = createNativeStackNavigator();

  return (
    <MainStack.Navigator screenOptions={{headerShown: false}}>
      {isAuthUser ? (
        <MainStack.Screen name="Drawer" component={DrawerNavigator} />
      ) : (
        <MainStack.Screen name="Auth" component={AuthStackNavigator} options={{animation: 'fade'}} />
      )}
    </MainStack.Navigator>
  );
};
