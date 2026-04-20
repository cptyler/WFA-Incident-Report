import React from 'react';
import { render } from '@testing-library/react-native';
import Dashboard from '../app/index';

// Mock the Expo Router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

// Mock the Zustand store so we don't have to deal with actually wiring up async storage in a pure component test
jest.mock('../store/incidentStore', () => ({
  useIncidentStore: jest.fn((selector) => {
    // If the component asks for resetIncident, give it a dummy function
    // If it asks for pastReports, give it an empty array
    const state = {
      resetIncident: jest.fn(),
      pastReports: []
    };
    return selector(state);
  }),
}));

describe('Dashboard Component (<index />)', () => {
  it('renders the core UI components without crashing', () => {
    const { getByText } = render(<Dashboard />);
    
    // Core labels should be present
    expect(getByText('WFA Reporter')).toBeTruthy();
    expect(getByText('Wilderness First Aid Protocol')).toBeTruthy();
    expect(getByText('NEW INCIDENT')).toBeTruthy();
    expect(getByText('Recent Reports')).toBeTruthy();
  });
  
  it('displays empty state when there are no past reports', () => {
    const { getByText } = render(<Dashboard />);
    expect(getByText('No local reports found. Start a new incident using the button above.')).toBeTruthy();
  });
});
