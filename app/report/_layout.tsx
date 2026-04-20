import { Stack, useRouter } from 'expo-router';
import { useColorScheme, Pressable, Text } from 'react-native';
import { Colors } from '../../constants/Colors';

export default function ReportLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.background },
        headerTintColor: theme.text,
        headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
        contentStyle: { backgroundColor: theme.background },
        headerRight: () => (
          <Pressable onPress={() => router.replace('/')} hitSlop={15} style={{ marginRight: 16, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: theme.error, fontWeight: 'bold', fontSize: 16, textAlign: 'center' }}>Cancel</Text>
          </Pressable>
        )
      }}>
      <Stack.Screen name="incident" options={{ title: '1: Incident & Scene' }} />
      <Stack.Screen name="primary" options={{ title: '2: Primary Assessment' }} />
      <Stack.Screen name="history" options={{ title: '3: SAMPLE History' }} />
      <Stack.Screen name="vitals" options={{ title: '4: Vitals Log' }} />
      <Stack.Screen name="exam" options={{ title: '5: Head-to-Toe Exam' }} />
      <Stack.Screen name="summary" options={{ title: '6: Notes & Summary', headerRight: () => null }} />
    </Stack>
  );
}
