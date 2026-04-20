import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import { CheckCircle2, XCircle, Wind, Activity, Ban, HeartPulse, Droplet, HeartOff, Calendar, Clock, Home, Smile, ShieldCheck, ShieldAlert, Move } from 'lucide-react-native';

const getIconForOption = (opt: string) => {
  switch(opt) {
    case 'Clear': return CheckCircle2;
    case 'Obstructed': return XCircle;
    case 'Normal': return Wind;
    case 'Labored': return Activity;
    case 'None': return Ban;
    case 'Pulse Present': return HeartPulse;
    case 'Severe Bleeding': return Droplet;
    case 'No Pulse': return HeartOff;
    case 'A+O x4': return Calendar;
    case 'A+O x3': return Clock;
    case 'A+O x2': return Home;
    case 'A+O x1': return Smile;
    case 'Unresponsive': return XCircle;
    case 'Protected': return ShieldCheck;
    case 'Exposed': return ShieldAlert;
    case 'Needs Moving': return Move;
    default: return CheckCircle2;
  }
};

const AssessmentButtonGroup = ({ label, helperText, value, options, onChange, theme }: any) => (
  <View style={styles.groupContainer}>
    <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
    {helperText && <Text style={[styles.helperText, { color: theme.text }]}>{helperText}</Text>}
    <View style={styles.buttonRow}>
      {options.map((opt: string) => {
        const Icon = getIconForOption(opt);
        return (
          <Pressable 
            key={opt}
            style={[styles.toggleButton, { 
              backgroundColor: value === opt ? theme.activeBackground : theme.card, 
              borderColor: theme.border 
            }]}
            onPress={() => onChange(opt)}
          >
            <Icon size={28} color={value === opt ? theme.activeText : theme.text} style={{ marginBottom: 8 }} />
            <Text style={[styles.toggleText, { color: value === opt ? theme.activeText : theme.text, textAlign: 'center' }]}>{opt}</Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

export default function PrimaryStep() {
  const router = useRouter();
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;
  const { airway, breathing, circulation, disability, environment, setIncidentField } = useIncidentStore();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      <AssessmentButtonGroup 
        label="A - Airway" 
        value={airway} 
        options={['Clear', 'Obstructed']} 
        onChange={(val: string) => setIncidentField({ airway: val })} 
        theme={theme} 
      />

      <AssessmentButtonGroup 
        label="B - Breathing" 
        value={breathing} 
        options={['Normal', 'Labored', 'None']} 
        onChange={(val: string) => setIncidentField({ breathing: val })} 
        theme={theme} 
      />

      <AssessmentButtonGroup 
        label="C - Circulation" 
        value={circulation} 
        options={['Pulse Present', 'Severe Bleeding', 'No Pulse']} 
        onChange={(val: string) => setIncidentField({ circulation: val })} 
        theme={theme} 
      />

      <AssessmentButtonGroup 
        label="D - Disability (LOR)" 
        helperText="Alert & Oriented to: Person (x1), Place (x2), Time (x3), Event (x4)"
        value={disability} 
        options={['A+O x4', 'A+O x3', 'A+O x2', 'A+O x1', 'Unresponsive']} 
        onChange={(val: string) => setIncidentField({ disability: val })} 
        theme={theme} 
      />

      <AssessmentButtonGroup 
        label="E - Environment" 
        value={environment} 
        options={['Protected', 'Exposed', 'Needs Moving']} 
        onChange={(val: string) => setIncidentField({ environment: val })} 
        theme={theme} 
      />

      <Pressable 
        style={({pressed}) => [styles.nextButton, { backgroundColor: theme.secondary, marginTop: 40 }, pressed && {opacity: 0.8}]}
        onPress={() => router.push('/report/history')}
      >
        <Text style={styles.nextText}>NEXT: SAMPLE HISTORY</Text>
      </Pressable>

      <View style={{height: 100}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  groupContainer: { marginBottom: 24 },
  label: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  helperText: { fontSize: 14, opacity: 0.7, marginBottom: 12, fontStyle: 'italic' },
  buttonRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggleButton: { paddingVertical: 16, paddingHorizontal: 20, borderRadius: 12, borderWidth: 1, flexGrow: 1, alignItems: 'center' },
  toggleText: { fontSize: 16, fontWeight: 'bold' },
  nextButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  nextText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 }
});
