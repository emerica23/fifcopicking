// export const AuthConfig = {
//   appId: '79203c9c-04c1-4cee-ac25-646bf80ebbfc',
//   appScopes: [
//     'openid',
//     'offline_access',
//     'profile',
//     'User.Read',
//     'MailboxSettings.Read',
//     'Calendars.ReadWrite',
//   ],
// };


export const AuthConfig = {
  issuer: 'https://login.microsoftonline.com/b115ed8f-a9ce-4084-8d94-1bb14e8550d4',
  clientId: '77e6c7c6-4ec1-4307-adc9-e7127077c34b',
  redirectUrl: 'com.fifcopicking://auth',
  scopes: ['openid', 'profile', 'email'],
  serviceConfiguration: {
    authorizationEndpoint:
      'https://login.microsoftonline.com/b115ed8f-a9ce-4084-8d94-1bb14e8550d4/oauth2/v2.0/authorize',
    tokenEndpoint:
      'https://login.microsoftonline.com/b115ed8f-a9ce-4084-8d94-1bb14e8550d4/oauth2/v2.0/token',
  },
};
