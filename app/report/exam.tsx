import { View, Text, StyleSheet, TextInput, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import { AutocompleteInput } from '../../components/AutocompleteInput';

export default function ExamStep() {
  const router = useRouter();
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;
  const { examFindings, setIncidentField } = useIncidentStore();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      <View style={[styles.instructions, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.instructionTitle, { color: theme.text }]}>Head-to-Toe Exam (DCAP-BTLS)</Text>
        <Text style={[styles.instructionText, { color: theme.text }]}>
          • Deformities  • Contusions  • Abrasions  • Punctures{'\n'}
          • Burns  • Tenderness  • Lacerations  • Swelling
        </Text>
      </View>

      <View style={{ marginTop: 24 }}>
        <AutocompleteInput 
          label="Exam Findings / Injuries" 
          value={examFindings} 
          onChange={(text) => setIncidentField({ examFindings: text })} 
          theme={theme} 
          suggestions={["No remarkable findings", "CMS Intact", "Swelling", "Bruising", "Deformity", "Tenderness", "Laceration"]} 
        />
      </View>

      <Pressable 
        style={({pressed}) => [styles.nextButton, { backgroundColor: theme.secondary, marginTop: 40, marginBottom: 100 }, pressed && {opacity: 0.8}]}
        onPress={() => router.push('/report/summary')}
      >
        <Text style={styles.nextText}>FINISH: VIEW SOAP NOTE</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  instructions: { padding: 16, borderRadius: 12, borderWidth: 1 },
  instructionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  instructionText: { fontSize: 15, lineHeight: 24, opacity: 0.8 },
  nextButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  nextText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 }
});
