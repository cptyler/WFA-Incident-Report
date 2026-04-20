import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface VitalsSet {
  id: string;
  time: string;
  lor: string;
  hr: string;
  rr: string;
  sctm: string;
  bp: string;
  pupils: string;
  imageUri?: string;
}

export interface HistoricalReport {
  id: string;
  savedAt: number;
  incidentDate: number;
  location: string;
  patientName: string;
  patientAge: string;
  patientGender: string;
  mechanism: 'MOI' | 'NOI' | '';
  chiefComplaint: string;
  airway: string;
  breathing: string;
  circulation: string;
  disability: string;
  environment: string;
  symptoms: string;
  allergies: string;
  medications: string;
  pertinentHistory: string;
  lastInOut: string;
  events: string;
  vitalsLog: VitalsSet[];
  examFindings: string;
}

export interface IncidentState {
  activeId?: string;
  incidentDate: number;
  location: string;
  patientName: string;
  patientAge: string;
  patientGender: string;
  mechanism: 'MOI' | 'NOI' | '';
  chiefComplaint: string;

  airway: string;
  breathing: string;
  circulation: string;
  disability: string;
  environment: string;

  symptoms: string;
  allergies: string;
  medications: string;
  pertinentHistory: string;
  lastInOut: string;
  events: string;

  vitalsLog: VitalsSet[];
  examFindings: string;

  pastReports: HistoricalReport[];

  setIncidentField: (field: Partial<IncidentState>) => void;
  addVitals: (vitals: Omit<VitalsSet, 'id'>) => void;
  removeVitals: (id: string) => void;
  resetIncident: () => void;
  loadReport: (id: string) => void;
  saveCompletedReport: () => void;
  deleteReport: (id: string) => void;
  loadPastReports: () => Promise<void>;
}

const initialState = {
  activeId: undefined,
  incidentDate: Date.now(),
  location: '',
  patientName: '',
  patientAge: '',
  patientGender: '',
  mechanism: '' as const,
  chiefComplaint: '',

  airway: '',
  breathing: '',
  circulation: '',
  disability: '',
  environment: '',

  symptoms: '',
  allergies: '',
  medications: '',
  pertinentHistory: '',
  lastInOut: '',
  events: '',

  vitalsLog: [],
  examFindings: '',
};

export const useIncidentStore = create<IncidentState>((set) => ({
  ...initialState,
  pastReports: [],
  
  setIncidentField: (fields) => set((state) => ({ ...state, ...fields })),
  
  addVitals: (vitals) => set((state) => ({
    vitalsLog: [...state.vitalsLog, { ...vitals, id: Math.random().toString(36).substring(2, 9) }]
  })),

  removeVitals: (id) => set((state) => ({
    vitalsLog: state.vitalsLog.filter(v => v.id !== id)
  })),
  
  loadReport: (id) => set((state) => {
    const target = state.pastReports.find(r => r.id === id);
    if (!target) return state;
    return { ...state, ...target, activeId: target.id };
  }),
  
  resetIncident: () => set({ ...initialState, incidentDate: Date.now() }),

  saveCompletedReport: () => set((state) => {
    const isExisting = !!state.activeId;
    const id = state.activeId || Math.random().toString(36).substring(2, 11);
    
    const report: HistoricalReport = {
      id,
      savedAt: Date.now(),
      incidentDate: state.incidentDate,
      location: state.location,
      patientName: state.patientName,
      patientAge: state.patientAge,
      patientGender: state.patientGender,
      mechanism: state.mechanism,
      chiefComplaint: state.chiefComplaint,
      airway: state.airway,
      breathing: state.breathing,
      circulation: state.circulation,
      disability: state.disability,
      environment: state.environment,
      symptoms: state.symptoms,
      allergies: state.allergies,
      medications: state.medications,
      pertinentHistory: state.pertinentHistory,
      lastInOut: state.lastInOut,
      events: state.events,
      vitalsLog: state.vitalsLog,
      examFindings: state.examFindings,
    };
    
    const newReports = isExisting 
      ? state.pastReports.map(r => r.id === id ? report : r)
      : [report, ...state.pastReports];
    
    // Fire-and-forget AsyncStorage save with error wrapper
    AsyncStorage.setItem('wfa-past-reports', JSON.stringify(newReports))
      .catch(err => console.warn("Failed to persist report:", err));
    
    return {
      ...state,
      pastReports: newReports,
      ...initialState,
      incidentDate: Date.now()
    };
  }),

  deleteReport: (id: string) => set((state) => {
    const newReports = state.pastReports.filter(r => r.id !== id);
    
    // Fire-and-forget AsyncStorage update with error wrapper
    AsyncStorage.setItem('wfa-past-reports', JSON.stringify(newReports))
      .catch(err => console.warn("Failed to delete report from storage:", err));
    
    return {
      ...state,
      pastReports: newReports,
    };
  }),

  loadPastReports: async () => {
    try {
      const stored = await AsyncStorage.getItem('wfa-past-reports');
      if (stored) {
        set({ pastReports: JSON.parse(stored) });
      }
    } catch (err) {
      console.warn("Failed to load historical reports:", err);
    }
  }
}));
