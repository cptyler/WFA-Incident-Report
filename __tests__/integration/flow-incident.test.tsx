import React from 'react';
import { render, userAction, resetStore } from '../utils/test-utils';
import Dashboard from '../../app/index';
import { useIncidentStore } from '../../store/incidentStore';

// We need an exact reference to our globally mocked router to assert if push was called
const mockRouter = require('expo-router').useRouter();

describe('Integration Flow: Initialize New Incident', () => {
  beforeEach(() => {
    resetStore();
    jest.clearAllMocks();
  });

  it('clears previous session variables and navigates to the incident creation loop when NEW INCIDENT is pressed', async () => {
    // 1. Manually dirty the store so we can prove it gets wiped
    useIncidentStore.getState().setIncidentField({ patientName: 'Dirty Variable' });
    expect(useIncidentStore.getState().patientName).toBe('Dirty Variable');

    // 2. Render the top-level application root
    const { getByText } = render(<Dashboard />);
    
    // 3. Replicate a physical tap gesture
    const newIncidentButton = getByText('NEW INCIDENT');
    await userAction.press(newIncidentButton);
    
    // 4. Assert State Mutation Constraints!
    const currentState = useIncidentStore.getState();
    expect(currentState.patientName).toBe(''); // Must be wiped clean!
    
    // 5. Assert Environment Navigation!
    expect(mockRouter.push).toHaveBeenCalledTimes(1);
    expect(mockRouter.push).toHaveBeenCalledWith('/report/incident');
  });
});
