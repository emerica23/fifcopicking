// api.cache(false);

module.exports = {
<<<<<<< HEAD
  presets: [
    "module:metro-react-native-babel-preset",
    ["@babel/preset-flow", {allowDeclareFields: true}],
  ],
  plugins: [
    'react-native-reanimated/plugin',
    ['module:react-native-dotenv',
=======
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
>>>>>>> 250242813a4531d375cd0e23b8efffb7db778c27
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
<<<<<<< HEAD
        },
    ],
    ['@babel/plugin-transform-private-methods', {'loose': true}]
  ],
=======
      },
    ],
  ],  
>>>>>>> 250242813a4531d375cd0e23b8efffb7db778c27
};
