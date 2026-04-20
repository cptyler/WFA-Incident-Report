import React from 'react';

// Mock React Native Web or core Expo APIs that crash in node test rendering
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');

jest.mock('expo-font', () => ({
  isLoaded: jest.fn(),
  loadAsync: jest.fn(),
}));

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
}));

jest.mock('expo-print', () => ({
  printToFileAsync: jest.fn(),
}));

jest.mock('expo-sharing', () => ({
  isAvailableAsync: jest.fn(),
  shareAsync: jest.fn(),
}));

jest.mock('expo-location', () => ({
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
}));

jest.mock('expo-modules-core', () => {
  return {
    NativeModulesProxy: {},
    Platform: { OS: 'ios' },
  };
});

jest.mock('expo', () => ({
  registerRootComponent: jest.fn(),
}));

const mockRouter = {
  push: jest.fn(),
  replace: jest.fn(),
  back: jest.fn(),
};

jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
  Link: 'Link',
  Stack: Object.assign(
    ({ children }) => <>{children}</>,
    { Screen: () => null }
  ),
}));
