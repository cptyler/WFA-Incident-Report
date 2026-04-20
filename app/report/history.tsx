import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import { AutocompleteInput } from '../../components/AutocompleteInput';

export default function HistoryStep() {
  const router = useRouter();
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;
  const { 
    symptoms, allergies, medications, pertinentHistory, lastInOut, events, 
    setIncidentField 
  } = useIncidentStore();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      <AutocompleteInput letterBadge="S" label="Symptoms" value={symptoms} onChange={(v: string) => setIncidentField({symptoms: v})} theme={theme} suggestions={['Pain', 'Nausea', 'Dizziness', 'Shortness of Breath', 'Bleeding']} />
      <AutocompleteInput letterBadge="A" label="Allergies" value={allergies} onChange={(v: string) => setIncidentField({allergies: v})} theme={theme} suggestions={['NKA (No Known Allergies)', 'Penicillin', 'Sulfa', 'Latex', 'Bee/Wasp Stings', 'Peanuts']} />
      <AutocompleteInput letterBadge="M" label="Medications" value={medications} onChange={(v: string) => setIncidentField({medications: v})} theme={theme} suggestions={['None', 'Ibuprofen', 'Acetaminophen', 'EpiPen', 'Antihistamine', 'Inhaler']} />
      <AutocompleteInput letterBadge="P" label="Pertinent History" value={pertinentHistory} onChange={(v: string) => setIncidentField({pertinentHistory: v})} theme={theme} suggestions={['None', 'Asthma', 'Diabetes', 'Heart Condition', 'Previous Sprain']} />
      <AutocompleteInput letterBadge="L" label="Last Intake / Output" value={lastInOut} onChange={(v: string) => setIncidentField({lastInOut: v})} theme={theme} suggestions={['< 1 hr ago', '1-4 hrs ago', 'Dehydrated', 'Normal Urination']} />
      <AutocompleteInput letterBadge="E" label="Events Leading Up" value={events} onChange={(v: string) => setIncidentField({events: v})} theme={theme} suggestions={['Fall', 'Slip', 'Blunt Force', 'Exhaustion', 'Insect Bite']} />

      <Pressable 
        style={({pressed}) => [styles.nextButton, { backgroundColor: theme.secondary, marginTop: 24, marginBottom: 100 }, pressed && {opacity: 0.8}]}
        onPress={() => router.push('/report/vitals')}
      >
        <Text style={styles.nextText}>NEXT: VITALS LOG</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  nextButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  nextText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 }
});
