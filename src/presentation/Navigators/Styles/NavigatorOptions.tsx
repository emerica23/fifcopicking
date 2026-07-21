import {DrawerNavigationOptions} from '@react-navigation/drawer';
import {NativeStackNavigationOptions} from '@react-navigation/native-stack';
import {StackNavigationOptions} from '@react-navigation/stack';
import {isHuge} from '../../Components/Templates/HeaderScreen';
import {themeColors} from '../../Themes/SuperApp/AppTheme';

export const GeneralOptions: NativeStackNavigationOptions = {
  headerShown: false,
  gestureEnabled: true,
  fullScreenGestureEnabled: true,
  animation: 'slide_from_right',
  gestureDirection: 'horizontal',
};

export const GeneralStackOptions: StackNavigationOptions = {
  headerShown: false,
  gestureEnabled: true,
  gestureDirection: 'horizontal',
};

export const ModalOptions: NativeStackNavigationOptions = {
  presentation: 'modal',
  animation: 'slide_from_bottom',
  gestureDirection: 'vertical',
  gestureEnabled: false,
  contentStyle: {marginTop: 0, padding: 0, borderTopLeftRadius: 30, borderTopRightRadius: 30, minWidth: '100%', width: '100%'},
};

export const FullModalOptions: NativeStackNavigationOptions = {
  presentation: isHuge ? 'fullScreenModal' : 'modal',
  animation: 'slide_from_bottom',
  gestureDirection: 'vertical',
  gestureEnabled: false,
  contentStyle: {marginTop: 0, padding: 0, borderTopLeftRadius: 30, borderTopRightRadius: 30, minWidth: '100%', width: '100%'},
};

export const DrawerOptions: DrawerNavigationOptions = {
  drawerStatusBarAnimation: 'fade',
  drawerHideStatusBarOnOpen: false,
  drawerType: 'front',
  headerShown: false,
  swipeEnabled: false,
  drawerActiveBackgroundColor: themeColors.accent,
  drawerActiveTintColor: themeColors.neutral[800],
  drawerInactiveTintColor: themeColors.neutral[700],
  drawerLabelStyle: {marginLeft: -20, fontFamily: 'Metropolis-SemiBold', fontWeight: 'normal', fontSize: 15},
  drawerItemStyle: {borderRadius: 25, paddingLeft: 5},
};
