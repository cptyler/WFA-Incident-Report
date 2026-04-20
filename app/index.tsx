import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../constants/Colors';
import { useIncidentStore } from '../store/incidentStore';
import { PlusCircle, FileText, AlertTriangle, Trash2 } from 'lucide-react-native';
import { exportReportPDF } from '../utils/pdfGenerator';
import { ScrollView } from 'react-native';

export default function Dashboard() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const resetIncident = useIncidentStore((state) => state.resetIncident);
  const pastReports = useIncidentStore((state) => state.pastReports);
  const deleteReport = useIncidentStore((state) => state.deleteReport);

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      "Delete Report",
      `Are you sure you want to permanently delete the report for ${name || 'Unknown Patient'}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteReport(id) }
      ]
    );
  };

  const startNewIncident = () => {
    console.log("Preparing New Incident Data...");
    try {
      resetIncident();
    } catch(err) {
      console.error("Zustand reset warning:", err);
    }
    router.push('/report/incident');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <AlertTriangle color={theme.primary} size={48} style={{ marginBottom: 16 }} />
        <Text style={[styles.title, { color: theme.text }]}>WFA Reporter</Text>
        <Text style={[styles.subtitle, { color: theme.text }]}>Wilderness First Aid Protocol</Text>
      </View>

      <Pressable 
        style={({pressed}) => [
          styles.bigButton, 
          { backgroundColor: theme.primary },
          pressed && { opacity: 0.8 }
        ]}
        onPress={startNewIncident}
      >
        <PlusCircle color="#FFFFFF" size={40} />
        <Text style={styles.bigButtonText}>NEW INCIDENT</Text>
      </Pressable>

      <View style={styles.listContainer}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Reports</Text>
        
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 }}>
          {pastReports.length === 0 ? (
            <View style={[styles.emptyCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <FileText color={theme.inactiveText} size={32} />
              <Text style={[styles.emptyText, { color: theme.inactiveText }]}>No local reports found. Start a new incident using the button above.</Text>
            </View>
          ) : (
            pastReports.map((report) => (
              <View key={report.id} style={{ flexDirection: 'row', marginBottom: 12, alignItems: 'stretch' }}>
                <Pressable 
                  style={({pressed}) => [
                    styles.historyCard, 
                    { backgroundColor: theme.card, borderColor: theme.border, flex: 1, marginBottom: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0, borderRightWidth: 0 },
                    pressed && { opacity: 0.7 }
                  ]}
                  onPress={() => {
                    useIncidentStore.getState().loadReport(report.id);
                    router.push('/report/incident');
                  }}
                >
                  <FileText color={theme.primary} size={28} />
                  <View style={styles.historyCardText}>
                    <Text style={[styles.historyName, { color: theme.text }]}>{report.patientName || 'Unknown Patient'}</Text>
                    <Text style={[styles.historyDate, { color: theme.inactiveText }]}>
                      {new Date(report.incidentDate).toLocaleDateString()} - {report.mechanism || 'Unknown Type'}
                    </Text>
                  </View>
                </Pressable>
                
                <Pressable 
                  style={({pressed}) => [
                    { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1, borderLeftWidth: 0, paddingHorizontal: 20, justifyContent: 'center', alignItems: 'center', borderTopRightRadius: 12, borderBottomRightRadius: 12 },
                    pressed && { backgroundColor: theme.error + '20' }
                  ]}
                  onPress={() => handleDelete(report.id, report.patientName)}
                >
                  <Trash2 color={theme.error || '#ef4444'} size={24} />
                </Pressable>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    opacity: 0.7,
    marginTop: 4,
  },
  bigButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    marginBottom: 40,
  },
  bigButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 12,
    letterSpacing: 0.5,
  },
  listContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  emptyCard: {
    padding: 32,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  historyCardText: {
    marginLeft: 16,
  },
  historyName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  historyDate: {
    fontSize: 14,
    marginTop: 4,
  },
});
