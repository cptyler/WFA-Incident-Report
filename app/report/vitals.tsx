import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Image } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'react-native';
import { Colors } from '../../constants/Colors';
import { useIncidentStore } from '../../store/incidentStore';
import { Plus, Trash2, Camera, ImageIcon } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';

export default function VitalsStep() {
  const router = useRouter();
  const theme = useColorScheme() === 'dark' ? Colors.dark : Colors.light;
  const { vitalsLog, addVitals, removeVitals } = useIncidentStore();

  const [lor, setLor] = useState('');
  const [hr, setHr] = useState('');
  const [rr, setRr] = useState('');
  const [sctm, setSctm] = useState('');
  const [bp, setBp] = useState('');
  const [pupils, setPupils] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);

  const handlePickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      if (asset.base64) {
        // Use the actual mime type of the asset if available, default to jpeg otherwise
        const mimeType = asset.mimeType || 'image/jpeg';
        setImageUri(`data:${mimeType};base64,${asset.base64}`);
      }
    }
  };

  const handleAddVitals = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    addVitals({ time, lor, hr, rr, sctm, bp, pupils, imageUri: imageUri || undefined });
    
    // Clear inputs
    setLor(''); setHr(''); setRr(''); setSctm(''); setBp(''); setPupils(''); setImageUri(null);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      <View style={[styles.addCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Record New Vitals</Text>
        
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Level of Responsiveness</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="A+Ox" placeholderTextColor={theme.inactiveText} value={lor} onChangeText={setLor} />
        </View>
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Heart Rate</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="BPM" keyboardType="numeric" placeholderTextColor={theme.inactiveText} value={hr} onChangeText={setHr} />
        </View>
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Respiratory Rate</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="Resp/m" keyboardType="numeric" placeholderTextColor={theme.inactiveText} value={rr} onChangeText={setRr} />
        </View>
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Skin Color / Temp / Moisture</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="Color/Temp/Moist" placeholderTextColor={theme.inactiveText} value={sctm} onChangeText={setSctm} />
        </View>
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Blood Pressure</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="120/80" placeholderTextColor={theme.inactiveText} value={bp} onChangeText={setBp} />
        </View>
        <View style={styles.inputWrap}>
          <Text style={[styles.label, { color: theme.text }]}>Pupils</Text>
          <TextInput style={[styles.input, { borderColor: theme.border, color: theme.text}]} 
            placeholder="PEARL" placeholderTextColor={theme.inactiveText} value={pupils} onChangeText={setPupils} />
        </View>

        <View style={styles.imageSection}>
          <Text style={[styles.label, { color: theme.text, marginBottom: 8 }]}>Evidence (Optional)</Text>
          
          {imageUri ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
              <Pressable onPress={() => setImageUri(null)} style={styles.removeImageBtn}>
                <Trash2 color="#FFF" size={20} />
              </Pressable>
            </View>
          ) : (
            <Pressable onPress={handlePickImage} style={[styles.imageButton, { borderColor: theme.border, backgroundColor: theme.background }]}>
              <ImageIcon color={theme.primary} size={24} />
              <Text style={[styles.imageBtnText, { color: theme.text }]}>Attach Photo from Library</Text>
            </Pressable>
          )}
        </View>

        <Pressable style={({pressed}) => [styles.addButton, { backgroundColor: theme.primary }, pressed && {opacity: 0.8}]} onPress={handleAddVitals}>
          <Plus color="#FFF" size={24} />
          <Text style={styles.addText}>SAVE VITALS SET</Text>
        </Pressable>
      </View>

      <Text style={[styles.historyTitle, { color: theme.text }]}>Vitals History ({vitalsLog.length})</Text>
      
      {vitalsLog.length === 0 ? (
        <Text style={[styles.emptyText, { color: theme.inactiveText }]}>No vitals recorded yet.</Text>
      ) : (
        vitalsLog.map((v) => (
          <View key={v.id} style={[styles.historyCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.historyHeader}>
              <Text style={[styles.historyTime, { color: theme.primary }]}>{v.time}</Text>
              <Pressable onPress={() => removeVitals(v.id)} hitSlop={10}>
                <Trash2 color={theme.error} size={20} />
              </Pressable>
            </View>
            <Text style={[styles.historyBody, { color: theme.text }]}>
              Responsiveness: {v.lor || '--'}{'\n'}
              Heart Rate: {v.hr || '--'} | Respiratory Rate: {v.rr || '--'}{'\n'}
              Skin: {v.sctm || '--'}{'\n'}
              Blood Pressure: {v.bp || '--'} | Pupils: {v.pupils || '--'}
            </Text>
            {v.imageUri && (
              <View style={styles.historyAttachment}>
                <ImageIcon color={theme.inactiveText} size={16} />
                <Text style={{ color: theme.inactiveText, marginLeft: 6, fontSize: 13, fontStyle: 'italic' }}>Contains Photo Evidence</Text>
              </View>
            )}
          </View>
        ))
      )}

      <Pressable 
        style={({pressed}) => [styles.nextButton, { backgroundColor: theme.secondary, marginTop: 40, marginBottom: 100 }, pressed && {opacity: 0.8}]}
        onPress={() => router.push('/report/exam')}
      >
        <Text style={styles.nextText}>NEXT: HEAD-TO-TOE</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  addCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 32 },
  cardTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  row: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  inputWrap: { flex: 1, marginBottom: 16 },
  label: { fontSize: 14, fontWeight: 'bold', marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: 'rgba(0,0,0,0.05)' },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 12, marginTop: 8 },
  addText: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  
  imageSection: { marginBottom: 24, paddingVertical: 8, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },
  imageButton: { flexDirection: 'row', alignItems: 'center', padding: 16, borderWidth: 1, borderStyle: 'dashed', borderRadius: 12, justifyContent: 'center' },
  imageBtnText: { marginLeft: 12, fontSize: 16, fontWeight: 'bold' },
  imagePreviewContainer: { position: 'relative', width: '100%', height: 200, borderRadius: 12, overflow: 'hidden' },
  imagePreview: { width: '100%', height: '100%' },
  removeImageBtn: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', padding: 10, borderRadius: 20 },

  historyTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  emptyText: { fontSize: 16, fontStyle: 'italic', marginBottom: 40 },
  historyCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  historyTime: { fontSize: 18, fontWeight: 'bold' },
  historyBody: { fontSize: 16, lineHeight: 28 },
  historyAttachment: { flexDirection: 'row', alignItems: 'center', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(0,0,0,0.05)' },

  nextButton: { padding: 24, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  nextText: { color: '#FFF', fontSize: 18, fontWeight: '900', letterSpacing: 1 }
});
