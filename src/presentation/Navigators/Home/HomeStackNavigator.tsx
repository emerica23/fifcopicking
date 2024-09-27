import {DrawerScreenProps} from '@react-navigation/drawer';
import {createStackNavigator, HeaderStyleInterpolators} from '@react-navigation/stack';
import {TransitionSpec} from '@react-navigation/stack/lib/typescript/src/types';
import React from 'react';
import {ReportFilter} from '../../Interfaces/Base/Integrations/QuickBooks/ReportFilter';
import {Feedback} from '../../Screens/Feedback/Feedback';
import {Dashboard} from '../../Screens/Home/Dashboard';
import {DeleteAccount} from '../../Screens/Home/DeleteAccount';
import {StreamingMessage} from '../../Screens/Home/StreamingMessage';
import {SortFilterOptions} from '../../Screens/Integrations/General/SortFilterOptions';
import {PersonalDashboard} from '../../Screens/PersonalTools/PersonalDashboard';
import {CompanyCreationStackNavigator, CompanyCreationStackParams} from '../Companies/CompanyCreationStackNavigator';
import {CompanyEditStackNavigator, CompanyEditStackParams} from '../Companies/CompanyEditStackNavigator';
import {CompanyLoaderStackNavigator, CompanyLoaderStackParams} from '../Companies/CompanyLoaderStackNavigator';
import {CalendarStackNavigator, CalendarStackParams} from '../Integrations/CalendarStackNavigator';
import {MessagingStackNavigator, MessagingStackParams} from '../Integrations/MessagingStackNavigator';
import {QuickbooksStackNavigator, QuickbooksStackParams} from '../Integrations/QuickbooksStackNavigator';
import {TicketingStackNavigator, TicketingStackParams} from '../Integrations/TicketingStackNavigator';
import {NestedNavigator} from '../NavigationRoutes';
import {OnboardingStackNavigator, OnboardingStackParams} from '../Onboarding/OnboardingStackNavigator';
import {GeneralStackOptions} from '../Styles/NavigatorOptions';
import {VCardStackNavigator, VCardStackParams} from '../VCard/VCardStackNavigator';

interface Props extends DrawerScreenProps<any, any> {}

export type HomeStackParams = {
  Dashboard: undefined;
  Feedback: {message: string};
  PersonalDashboard: undefined;
  MessagingStackNavigator: NestedNavigator<MessagingStackParams>;
  TicketingStackNavigator: NestedNavigator<TicketingStackParams>;
  CalendarStackNavigator: NestedNavigator<CalendarStackParams>;
  CompanyCreationStackNavigator: NestedNavigator<CompanyCreationStackParams>;
  CompanyEditStackNavigator: NestedNavigator<CompanyEditStackParams>;
  VCardStackNavigator: NestedNavigator<VCardStackParams>;
  SynchronizationView: {companyId: string; integrationDomain: string};
  QuickbooksStackNavigator: NestedNavigator<QuickbooksStackParams>;
  SortFilterOptions: {filterOptions: ReportFilter[]; showFilterOptions: boolean};
  OnboardingStackNavigator: NestedNavigator<OnboardingStackParams>;
  CompanyLoaderStackNavigator: NestedNavigator<CompanyLoaderStackParams>;
  StreamingMessages: undefined;
  DeleteAccount: undefined;
};

export const HomeStackNavigator = (drawer: Props) => {
  const Stack = createStackNavigator<HomeStackParams>();
  const fadeAnimation: TransitionSpec = {
    animation: 'timing',
    config: {
      duration: 200,
    },
  };

  return (
    <Stack.Navigator screenOptions={{...GeneralStackOptions, animationTypeForReplace: 'pop', headerTitleAlign: 'center'}}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="PersonalDashboard" component={PersonalDashboard} />
      <Stack.Screen name="VCardStackNavigator" component={VCardStackNavigator} />
      <Stack.Screen name="CompanyCreationStackNavigator" component={CompanyCreationStackNavigator} />
      <Stack.Screen name="CompanyEditStackNavigator" options={{animationTypeForReplace: 'push'}} component={CompanyEditStackNavigator} />
      <Stack.Screen name="MessagingStackNavigator" component={MessagingStackNavigator} />
      <Stack.Screen name="TicketingStackNavigator" component={TicketingStackNavigator} />
      <Stack.Screen name="QuickbooksStackNavigator" component={QuickbooksStackNavigator} />
      <Stack.Screen name="CalendarStackNavigator" component={CalendarStackNavigator} />
      <Stack.Screen name="SortFilterOptions" component={SortFilterOptions} />
      <Stack.Screen name="OnboardingStackNavigator" component={OnboardingStackNavigator} />
      <Stack.Screen name="Feedback" component={Feedback} />
      <Stack.Screen name="StreamingMessages" component={StreamingMessage}></Stack.Screen>
      <Stack.Screen
        name="CompanyLoaderStackNavigator"
        options={{
          transitionSpec: {open: fadeAnimation, close: fadeAnimation},
          headerStyleInterpolator: HeaderStyleInterpolators.forFade,
          cardStyleInterpolator: ({current, next}) => {
            const opacity = next
              ? 1
              : current.progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                });
            return {
              cardStyle: {opacity},
            };
          },
        }}
        component={CompanyLoaderStackNavigator}
      />
      <Stack.Screen name="DeleteAccount" component={DeleteAccount} />
    </Stack.Navigator>
  );
};
