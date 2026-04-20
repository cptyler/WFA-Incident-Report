import { View, Text, StyleSheet, TextInput, ScrollView, Pressable } from 'react-native';
import React from 'react';

export const AutocompleteInput = ({ 
  label, 
  value, 
  onChange, 
  theme, 
  suggestions = [],
  letterBadge,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  theme: any;
  suggestions?: string[];
  letterBadge?: string;
}) => {
  const handleSuggestionPress = (suggestion: string) => {
    // If empty, just set it. If not, append it with a comma
    if (!value || value.trim() === '') {
      onChange(suggestion);
    } else {
      onChange(`${value.trim()}, ${suggestion}`);
    }
  };

  return (
    <View style={styles.inputGroup}>
      <View style={styles.headerRow}>
        <View style={styles.labelRow}>
          {letterBadge && (
            <View style={[styles.letterBadge, { backgroundColor: theme.primary }]}>
              <Text style={styles.letter}>{letterBadge}</Text>
            </View>
          )}
          <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
        </View>
      </View>

      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
        multiline
        value={value}
        onChangeText={onChange}
        placeholder="Tap to enter..."
        placeholderTextColor={theme.inactiveText}
      />

      {suggestions.length > 0 && (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.suggestionScroll}
          contentContainerStyle={styles.suggestionContainer}
        >
          {suggestions.map((suggestion) => (
            <Pressable 
              key={suggestion}
              onPress={() => handleSuggestionPress(suggestion)}
              style={({ pressed }) => [
                styles.suggestionChip, 
                { 
                  backgroundColor: theme.card,
                  borderColor: theme.border,
                },
                pressed && { opacity: 0.7, backgroundColor: theme.primary }
              ]}
            >
              <Text style={[styles.suggestionText, { color: theme.primary }]}>+ {suggestion}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputGroup: { marginBottom: 24 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  labelRow: { flexDirection: 'row', alignItems: 'center' },
  letterBadge: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  letter: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  label: { fontSize: 18, fontWeight: 'bold' },
  input: { borderWidth: 1, borderRadius: 12, padding: 16, fontSize: 18, minHeight: 80, textAlignVertical: 'top' },
  suggestionScroll: { marginTop: 10 },
  suggestionContainer: { gap: 8, paddingRight: 20 },
  suggestionChip: { 
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 20, 
    borderWidth: 1,
    marginRight: 8 // Fallback for pure gap lack on some environments
  },
  suggestionText: { 
    fontSize: 14, 
    fontWeight: 'bold' 
  }
});
