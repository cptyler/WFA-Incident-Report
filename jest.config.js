module.exports = {
  preset: 'react-native',
  testPathIgnorePatterns: ['/node_modules/', '/__tests__/utils/'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg|lucide-react-native)'
  ],
  moduleNameMapper: {
    '^expo-router$': '<rootDir>/__mocks__/expo-router.js',
    '^expo-print$': '<rootDir>/__mocks__/expo-print.js',
    '^expo-sharing$': '<rootDir>/__mocks__/expo-sharing.js',
    '^@expo/vector-icons$': '<rootDir>/__mocks__/@expo/vector-icons.js',
  },
  setupFiles: ['<rootDir>/jestSetup.js'],
};
