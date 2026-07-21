// api.cache(false);

module.exports = {
  presets: [
    ['module:metro-react-native-babel-preset'],
    ['@babel/preset-flow', {allowDeclareFields: true}],
  ],
  plugins: [
    ['react-native-reanimated/plugin'],
    ['module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
        },
    ],
    ['@babel/plugin-transform-private-methods', {'loose': true}],
  ],
};
