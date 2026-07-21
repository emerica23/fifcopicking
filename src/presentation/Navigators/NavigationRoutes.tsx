import {BottomTabNavigationProp as RNBottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {DrawerNavigationProp as RNDrawerNavigationProp} from '@react-navigation/drawer';
import type {NavigatorScreenParams, RouteProp} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {AuthStackParams} from './Authorization/AuthStackNavigator';
import {RootDrawerParams} from './Drawer/DrawerNavigator';
import {HomeStackParams} from './Home/HomeStackNavigator';
import {BottomTabParams} from './BottomTab/BottomTabNavigator';
import {CommunityStackParams} from './Community/CommunityStackNavigator';
import {CompanyCreationStackParams} from './Companies/CompanyCreationStackNavigator';
import {CompanyEditStackParams} from './Companies/CompanyEditStackNavigator';
import {CompanyLoaderStackParams} from './Companies/CompanyLoaderStackNavigator';
import {CalendarStackParams} from './Integrations/CalendarStackNavigator';
import {MessagingStackParams} from './Integrations/MessagingStackNavigator';
import {TicketingStackParams} from './Integrations/TicketingStackNavigator';
import {MainNavigatorStackParams} from './MainNavigator';
import {VCardStackParams} from './VCard/VCardStackNavigator';



import {ChequeoCamionesStackParams} from './Fifco/ChequeoCamionesStackNavigator';

// Simpler way for nested route
export type NestedNavigator<T> = NavigatorScreenParams<T>;

// -------------------------------------------------------------------
/**
 * Navigators Screen Redirections
 * These types are used to navigate between screens in navigators.
 **/

//--------------------------------------------------------------------
// Fifco 
export type ChequeoCamionesNavigationProp = NativeStackNavigationProp<ChequeoCamionesStackParams>;

/**
 * Not demo-able
 **/
export type MainNavigationProp = NativeStackNavigationProp<MainNavigatorStackParams>;
export type AuthStackNavigationProp = NativeStackNavigationProp<AuthStackParams>;
export type CommunityStackNavigationProp = NativeStackNavigationProp<CommunityStackParams>;
export type CompanyCreationNavigationProp = NativeStackNavigationProp<CompanyCreationStackParams>;
export type CompanyEditNavigationProp = NativeStackNavigationProp<CompanyEditStackParams>;

// -------------------------------------------------------------------

/**
 * Features navigators
 **/
export type HomeStackNavigationProp = NativeStackNavigationProp<HomeStackParams>;
export type DrawerNavigationProp = RNDrawerNavigationProp<RootDrawerParams>;
export type MessagingStackNavigationProp = NativeStackNavigationProp<MessagingStackParams>;
export type BottomTabNavigationProp = RNBottomTabNavigationProp<BottomTabParams>;
export type CompanyLoaderNavigationProp = NativeStackNavigationProp<CompanyLoaderStackParams>;

// -------------------------------------------------------------------
/**
 * Screens Route Props
 * These types are used to retrieve the params or to be able to do querys from the screens after navigation is completed.
 **/
export type LoginScreenRouteProp = RouteProp<AuthStackParams, 'RequestPhoneScreen'>;
// VCard / Profile
export type VCardQRCodeRouteProp = RouteProp<VCardStackParams, 'VCardQRCode'>;

// Companies
export type CompanyLoadRouteProp = RouteProp<CompanyLoaderStackParams, 'LoadCompany'>;
// Community Connect
export type ContactDetailsRouteProp = RouteProp<CommunityStackParams, 'ContactDetails'>;

// Ticketing Integration
export type ServiceOptionsRouteProp = RouteProp<TicketingStackParams, 'ServiceOptions'>;

// Calendar Integration
export type EventDetailRouteProp = RouteProp<CalendarStackParams, 'EventDetail'>;

// General Integration
export type SynchronizationRouteProp = RouteProp<HomeStackParams, 'SynchronizationView'>;
