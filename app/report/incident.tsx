import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import * as Location from 'expo-location';
import { MapPin, Zap, HeartPulse } from 'lucide-react-native';
import { AutocompleteInput } from '../../components/AutocompleteInput';

export default function IncidentStep() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const { location, patientName, patientAge, patientGender, mechanism, chiefComplaint, setIncidentField } = useIncidentStore();
  const [isLocating, setIsLocating] = useState(false);

  const handleGetLocation = async () => {
    setIsLocating(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access in your device settings to use this feature.');
        setIsLocating(false);
        return;
      }
      let loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const coords = `${loc.coords.latitude.toFixed(5)}, ${loc.coords.longitude.toFixed(5)}`;
      
      // If there's already text, append it. Otherwise, set it.
      const newLoc = location ? `${location} (${coords})` : coords;
      setIncidentField({ location: newLoc });
    } catch (error) {
      Alert.alert('Error', 'Could not fetch location. Ensure GPS is enabled.');
    } finally {
      setIsLocating(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.label, { color: theme.text }]}>Patient Details</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border, marginBottom: 12 }]}
        placeholder="Patient Name"
        placeholderTextColor={theme.inactiveText}
        value={patientName}
        onChangeText={(text) => setIncidentField({ patientName: text })}
      />
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 24 }}>
        <TextInput
          style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border, flex: 1 }]}
          placeholder="Age / DOB"
          placeholderTextColor={theme.inactiveText}
          value={patientAge}
          onChangeText={(text) => setIncidentField({ patientAge: text })}
        />
        <TextInput
          style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border, flex: 1 }]}
          placeholder="Sex / Gender"
          placeholderTextColor={theme.inactiveText}
          value={patientGender}
          onChangeText={(text) => setIncidentField({ patientGender: text })}
        />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <Text style={[styles.label, { color: theme.text, marginBottom: 0 }]}>Incident Location</Text>
        <Pressable onPress={handleGetLocation} style={{ flexDirection: 'row', alignItems: 'center' }}>
          {isLocating ? <ActivityIndicator size="small" color={theme.primary} /> : <MapPin color={theme.primary} size={20} />}
          <Text style={{ color: theme.primary, fontWeight: 'bold', marginLeft: 6 }}>Get GPS</Text>
        </Pressable>
      </View>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        placeholder="Where are you? (Trail name, coordinates)"
        placeholderTextColor={theme.inactiveText}
        value={location}
        onChangeText={(text) => setIncidentField({ location: text })}
      />

      <Text style={[styles.label, { color: theme.text, marginTop: 24 }]}>Mechanism of Injury (MOI) / Nature of Illness (NOI)</Text>
      <View style={styles.buttonRow}>
        <Pressable 
          style={[styles.toggleButton, { backgroundColor: mechanism === 'MOI' ? theme.activeBackground : theme.card, borderColor: theme.border }]}
          onPress={() => setIncidentField({ mechanism: 'MOI' })}
        >
          <Zap size={32} color={mechanism === 'MOI' ? theme.activeText : theme.text} style={{ marginBottom: 12 }} />
          <Text style={[styles.toggleText, { color: mechanism === 'MOI' ? theme.activeText : theme.text }]}>Trauma (MOI)</Text>
        </Pressable>
        <Pressable 
          style={[styles.toggleButton, { backgroundColor: mechanism === 'NOI' ? theme.activeBackground : theme.card, borderColor: theme.border }]}
          onPress={() => setIncidentField({ mechanism: 'NOI' })}
        >
          <HeartPulse size={32} color={mechanism === 'NOI' ? theme.activeText : theme.text} style={{ marginBottom: 12 }} />
          <Text style={[styles.toggleText, { color: mechanism === 'NOI' ? theme.activeText : theme.text }]}>Medical (NOI)</Text>
        </Pressable>
      </View>

      <View style={{ marginTop: 24 }}>
        <AutocompleteInput 
          label="Chief Complaint" 
          value={chiefComplaint} 
          onChange={(text) => setIncidentField({ chiefComplaint: text })} 
          theme={theme} 
          suggestions={['Twisted Ankle', 'Laceration', 'Head Injury', 'Heat Exhaustion', 'Hypothermia', 'Allergic Reaction']} 
        />
      </View>

      <Pressable 
        style={({pressed}) => [styles.nextButton, { backgroundColor: theme.secondary, marginTop: 40 }, pressed && {opacity: 0.8}]}
        onPress={() => router.push('/report/primary')}
      >
        <Text style={styles.nextText}>NEXT: PRIMARY ASSESSMENT</Text>
      </Pressable>

      <View style={{height: 100}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  input: { borderWidth: 1, borderRadius: 12, padding: 16, fontSize: 18, minHeight: 64 },
  textArea: { minHeight: 120, textAlignVertical: 'top' },
  buttonRow: { flexDirection: 'row', gap: 12 },
  toggleButton: { flex: 1, padding: 20, borderRadius: 12, borderWidth: 1, alignItems: 'center' },
  toggleText: { fontSize: 18, fontWeight: 'bold' },
  nextButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  nextText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 }
});
