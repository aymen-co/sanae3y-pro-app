import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/colors';
import { useCategories } from '../api';

export default function CategoriesScreen({ onBack, onPick }: { onBack: () => void; onPick: (id: string) => void }) {
  const categories = useCategories();
  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>الصنايعي</Text>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backChevron}>›</Text>
        </Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.grid}>
        {categories.map((c) => (
          <Pressable key={c.id} style={styles.item} onPress={() => onPick(c.id)}>
            <Image source={{ uri: c.image }} style={styles.image} />
            <Text style={styles.label}>{c.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page, paddingTop: 56 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  title: { fontSize: 17, fontWeight: '800', color: colors.navy },
  backButton: { position: 'absolute', right: 16, top: -4, padding: 6 },
  backChevron: { fontSize: 26, color: colors.gray, fontWeight: '600' },
  grid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
  },
  item: { width: '33.33%', alignItems: 'center', marginBottom: 22 },
  image: { width: 92, height: 92, borderRadius: 46 },
  label: { marginTop: 8, fontSize: 13, color: colors.text },
});
