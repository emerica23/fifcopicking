import {createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList} from '@react-navigation/drawer';
import {NavigatorScreenParams} from '@react-navigation/native';
import {Box, Heading, HStack, Spinner, Text, View, VStack} from 'native-base';
import React from 'react';
import {ImageBackground, Platform, TouchableOpacity, useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {HeaderBackground} from '../../Assets/AssetStaticStore';
import {ComingSoonFeatureAlert} from '../../Components/Demo/Sponsor/ComingSoonFeatureAlert';
import {BottomItem} from '../../Components/Drawer/BottomItem';
import {ListCustomItem} from '../../Components/Drawer/ListCustomItem';
import {ProfilePhoto} from '../../Components/General/ProfilePhoto';
import {SafeAreaScreen} from '../../Components/General/SafeAreaScreen';
import {useMenuOptions} from '../../Hooks/App/Menu/useMenuOptions';
import {useConverters} from '../../Hooks/General/useConverters';
import {useIcon} from '../../Hooks/General/useIcon';
import {useTranslation} from '../../Hooks/General/useTranslation';
import {useWebBrowser} from '../../Hooks/General/useWebBrowser';
import {useLogoutUser} from '../../Hooks/Users/useLogoutUser';
import {themeColors} from '../../Themes/SuperApp/AppTheme';
import {privacyPolicyLink} from '../../Utils/Resources/Links';
import {BottomTabNavigator, BottomTabParams} from '../BottomTab/BottomTabNavigator';
import {DrawerOptions} from '../Styles/NavigatorOptions';

export type RootDrawerParams = {
  Root: NavigatorScreenParams<BottomTabParams>;
};

export const DrawerNavigator = () => {
  const translate = useTranslation();
  const {height} = useWindowDimensions();
  const {BTPowerGrayIcon, DeleteIcon, FeedbackIcon, IoniconsIcon, CommunityPersonIcon, FontistoIcon} = useIcon();
  const {bottom} = useSafeAreaInsets();
  const {handleOpenWebBrowser} = useWebBrowser();
  const {isLoading, logoutUserSession} = useLogoutUser();
  const {isEmptyString} = useConverters();
  const {
    userFirstName,
    showPopUp,
    showDeleteModal,
    handleViewEditProfile,
    handleOpenFeedbackModal,
    handleTogglePopup,
    handleOpenDeleteAccount,
    handleViewCommunity,
  } = useMenuOptions();

  const Drawer = createDrawerNavigator<RootDrawerParams>();

  const DrawerContent = (props: DrawerContentComponentProps) => {
    return (
      <View style={{flex: 1}} backgroundColor={themeColors.neutral[150]}>
        <View height={160} width={'100%'} backgroundColor={themeColors.neutral[150]}>
          <ImageBackground source={HeaderBackground} resizeMode="cover" style={{height: '100%', width: '100%', overflow: 'hidden'}}>
            <SafeAreaScreen backgroundColor="transparent">
              <HStack alignItems="center" paddingY={Platform.OS === 'ios' ? 6 : 16}>
                <View style={{flex: 1, alignItems: 'center'}} marginLeft={2}>
                  <ProfilePhoto />
                </View>
                <View style={{flex: 2}}>
                  <VStack space={2}>
                    <Heading numberOfLines={1} paddingRight={1} fontSize={{base: 'xl', lg: '3xl', xl: '3xl'}} fontFamily={'body'} fontWeight={400}>
                      {!isEmptyString(userFirstName) ? `${userFirstName}` : 'BOSS'}
                    </Heading>
                    <TouchableOpacity activeOpacity={0.5} onPress={handleViewEditProfile}>
                      <HStack alignItems={'center'}>
                        <Text fontSize={{base: 'md', lg: 'xl', xl: 'xl'}} fontWeight={200}>
                          {translate('drawerEditProfile')}
                        </Text>
                        <IoniconsIcon name="chevron-forward" size={5} marginTop={0.4} color={'gray.500'} />
                      </HStack>
                    </TouchableOpacity>
                  </VStack>
                </View>
              </HStack>
            </SafeAreaScreen>
          </ImageBackground>
        </View>

        <DrawerContentScrollView
          {...props}
          style={{
            backgroundColor: themeColors.neutral[100],
            borderTopRightRadius: 35,
          }}
          contentContainerStyle={{
            marginTop: Platform.OS === 'ios' ? -20 : 0,
          }}>
          <DrawerItemList {...props} />
          <ListCustomItem
            icon={<CommunityPersonIcon color={themeColors.neutral[800]} size={32} />}
            title={translate('drawerCommunity')}
            onPress={handleViewCommunity}
          />
          <ListCustomItem
            icon={<FeedbackIcon size={32} color={themeColors.neutral[800]} />}
            title={translate('drawerSendFeedback')}
            onPress={handleOpenFeedbackModal}></ListCustomItem>
          <ListCustomItem
            icon={
              <Box style={{paddingLeft: 5, paddingRight: 3}}>
                <FontistoIcon color={themeColors.neutral[800]} name="locked" size={6} />
              </Box>
            }
            title={translate('drawerPrivacyPolicy')}
            onPress={() => handleOpenWebBrowser(privacyPolicyLink)}></ListCustomItem>
        </DrawerContentScrollView>
        <Box
          position={'absolute'}
          shadow={1}
          borderTopWidth={1}
          borderTopColor={'gray.200'}
          height={height * 0.2}
          backgroundColor={themeColors.neutral[100]}
          bottom={0}
          left={0}
          right={0}>
          <VStack flex={1} space={4} marginTop={5} marginLeft={5} marginBottom={bottom ? bottom : 5} justifyContent={'center'}>
            <BottomItem
              icon={<DeleteIcon height={30} width={30} />}
              title={translate('generalDeleteAccount')}
              color={themeColors.error}
              onPress={handleOpenDeleteAccount}
            />
            <HStack alignItems={'center'} space={3}>
              <BottomItem
                icon={<BTPowerGrayIcon height={30} width={30} />}
                title={isLoading ? translate('loggingOut') : translate('logoutBtn')}
                color={themeColors.neutral[700]}
                onPress={logoutUserSession}
              />
              {isLoading && <Spinner size={'sm'} color={themeColors.secondary} />}
            </HStack>
          </VStack>
        </Box>
      </View>
    );
  };

  return (
    <>
      <ComingSoonFeatureAlert isOpen={showPopUp} onClose={handleTogglePopup} />
      <Drawer.Navigator backBehavior="firstRoute" drawerContent={props => <DrawerContent {...props} />} screenOptions={DrawerOptions}>
        <Drawer.Screen
          options={{
            title: translate('drawerHome'),
            drawerIcon({color}) {
              return <IoniconsIcon name="home-sharp" size={6} color={color} />;
            },
          }}
          name={'Root'}
          component={BottomTabNavigator}
        />
      </Drawer.Navigator>
    </>
  );
};
