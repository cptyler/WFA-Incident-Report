import { View, Text, StyleSheet, ScrollView, Pressable, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import { exportReportPDF } from '../../utils/pdfGenerator';

export default function SummaryStep() {
  const router = useRouter();
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;
  const state = useIncidentStore();

  const exportPDF = async () => {
    await exportReportPDF(state);
  };

  const finishReport = () => {
    state.saveCompletedReport();
    router.replace('/');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>Report Complete</Text>
        <Text style={[styles.subtitle, { color: theme.inactiveText }]}>Review and export your SOAP note below.</Text>
      </View>

      <Pressable 
        style={({pressed}) => [styles.exportButton, { backgroundColor: theme.primary }, pressed && {opacity: 0.8}]}
        onPress={exportPDF}
      >
        <Text style={styles.exportText}>EXPORT PDF</Text>
      </Pressable>

      <Pressable 
        style={({pressed}) => [styles.doneButton, { backgroundColor: theme.card, borderColor: theme.border }, pressed && {opacity: 0.8}]}
        onPress={finishReport}
      >
        <Text style={[styles.doneText, { color: theme.text }]}>SAVE AND CLOSE</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { alignItems: 'center', marginVertical: 40 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, textAlign: 'center' },
  exportButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4, marginBottom: 20 },
  exportText: { color: '#FFF', fontSize: 20, fontWeight: '900', letterSpacing: 1 },
  doneButton: { padding: 20, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  doneText: { fontSize: 16, fontWeight: 'bold' }
});
