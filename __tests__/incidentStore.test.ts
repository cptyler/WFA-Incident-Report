import { useIncidentStore } from '../store/incidentStore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
}));

describe('incidentStore', () => {
  beforeEach(() => {
    // Reset store state before each test
    useIncidentStore.getState().resetIncident();
  });

  test('should initialize with default state', () => {
    const state = useIncidentStore.getState();
    expect(state.patientName).toBe('');
    expect(state.mechanism).toBe('');
    expect(state.vitalsLog.length).toBe(0);
    expect(state.pastReports.length).toBe(0);
  });

  test('should update fields using setIncidentField', () => {
    useIncidentStore.getState().setIncidentField({ patientName: 'John Doe', patientAge: '30' });
    const state = useIncidentStore.getState();
    expect(state.patientName).toBe('John Doe');
    expect(state.patientAge).toBe('30');
  });

  test('should add vitals correctly', () => {
    const sampleVitals = {
      time: '12:00',
      lor: 'A&O x4',
      hr: '80',
      rr: '16',
      sctm: 'Pink/Warm/Dry',
      bp: '120/80',
      pupils: 'PERRL',
    };
    useIncidentStore.getState().addVitals(sampleVitals);
    const state = useIncidentStore.getState();
    expect(state.vitalsLog.length).toBe(1);
    expect(state.vitalsLog[0].hr).toBe('80');
    expect(state.vitalsLog[0].id).toBeDefined();
  });

  test('should remove vitals correctly', () => {
    useIncidentStore.getState().addVitals({
      time: '12:00', lor: '', hr: '80', rr: '', sctm: '', bp: '', pupils: ''
    });
    
    let state = useIncidentStore.getState();
    const vitalId = state.vitalsLog[0].id;
    
    useIncidentStore.getState().removeVitals(vitalId);
    state = useIncidentStore.getState();
    expect(state.vitalsLog.length).toBe(0);
  });

  test('saveCompletedReport should add to pastReports and reset live data', () => {
    useIncidentStore.getState().setIncidentField({ patientName: 'Jane Smith', mechanism: 'MOI' });
    useIncidentStore.getState().saveCompletedReport();
    
    const state = useIncidentStore.getState();
    
    // Live data should be wiped
    expect(state.patientName).toBe('');
    expect(state.mechanism).toBe('');
    
    // Past reports should have 1 entry
    expect(state.pastReports.length).toBe(1);
    expect(state.pastReports[0].patientName).toBe('Jane Smith');
    expect(state.pastReports[0].id).toBeDefined();
    
    // AsyncStorage.setItem should have been called
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      'wfa-past-reports',
      expect.stringContaining('Jane Smith')
    );
  });
  
  test('loadReport should pull a past report into live state', () => {
    // Save one first
    useIncidentStore.getState().setIncidentField({ patientName: 'Bob', mechanism: 'NOI' });
    useIncidentStore.getState().saveCompletedReport();
    
    let state = useIncidentStore.getState();
    const reportId = state.pastReports[0].id; // The ID that was just generated
    
    // Load it back
    useIncidentStore.getState().loadReport(reportId);
    state = useIncidentStore.getState();
    
    // The live state should now be populated
    expect(state.patientName).toBe('Bob');
    expect(state.mechanism).toBe('NOI');
    expect(state.activeId).toBe(reportId);
  });

  test('deleteReport should remove the specified report from pastReports', () => {
    // Save a report first
    useIncidentStore.getState().setIncidentField({ patientName: 'Delete Me', mechanism: 'MOI' });
    useIncidentStore.getState().saveCompletedReport();
    
    let state = useIncidentStore.getState();
    const reportId = state.pastReports[0].id;
    
    expect(state.pastReports.length).toBe(1);
    
    // Delete the report
    useIncidentStore.getState().deleteReport(reportId);
    state = useIncidentStore.getState();
    
    expect(state.pastReports.length).toBe(0);
    
    // AsyncStorage.setItem should have been called to reflect the empty array
    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      'wfa-past-reports',
      '[]'
    );
  });
});
