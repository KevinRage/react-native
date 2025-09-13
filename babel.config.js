module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        envName: 'APP_ENV',
        moduleName: '@env',
        path: '.env',
        "blocklist": [
        "GITHUB_TOKEN"
      ],
      "allowlist": [
        "API_URL",
        "API_TOKEN",
        "TOKEN",
      ],
      "safe": true
      },
    ],
  ],
};
