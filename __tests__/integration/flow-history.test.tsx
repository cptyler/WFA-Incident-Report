import React from 'react';
import { render, userAction, resetStore } from '../utils/test-utils';
import Dashboard from '../../app/index';
import { useIncidentStore } from '../../store/incidentStore';

const mockRouter = require('expo-router').useRouter();

describe('Integration Flow: Historic Record Restoration', () => {
  beforeEach(() => {
    resetStore();
    jest.clearAllMocks();
  });

  it('renders a historic block based on async state and pushes its configuration directly to active memory on user tap', async () => {
    
    // 1. Manually inject a historic database entry bypassing typical creation
    const historicData = {
      id: 'hx-123',
      savedAt: 1712000000000,
      incidentDate: 1712000000000,
      location: 'Integration Test Site',
      patientName: 'Jane Integration',
      patientAge: '28',
      patientGender: 'F',
      mechanism: 'MOI' as const,
      chiefComplaint: 'Broken pipeline',
      airway: '', breathing: '', circulation: '', disability: '', environment: '',
      symptoms: '', allergies: '', medications: '', pertinentHistory: '', lastInOut: '', events: '',
      vitalsLog: [], examFindings: ''
    };
    
    useIncidentStore.setState({ pastReports: [historicData] });

    // 2. Mount Dashboard
    const { getByText, findByText } = render(<Dashboard />);

    // 3. Because the state is populated, the dashboard should show the specific user
    const tileName = await findByText('Jane Integration');
    expect(tileName).toBeTruthy();
    
    // 4. Physically tap the specific user's tile overlay
    await userAction.press(tileName);

    // 5. Assert the background memory cache dynamically loaded her variables to be active
    const activeState = useIncidentStore.getState();
    expect(activeState.activeId).toBe('hx-123');
    expect(activeState.patientName).toBe('Jane Integration');
    expect(activeState.location).toBe('Integration Test Site');
    
    // 6. Confirm the system pushed the user seamlessly to the wizard for editing
    expect(mockRouter.push).toHaveBeenCalledWith('/report/incident');
  });
});
