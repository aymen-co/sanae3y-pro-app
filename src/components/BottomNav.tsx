import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export type TabKey = 'home' | 'orders' | 'menu';

const tabs: { key: TabKey; label: string; icon: string }[] = [
  { key: 'home', label: 'الرئيسية', icon: '🏠' },
  { key: 'orders', label: 'الطلبات', icon: '📋' },
  { key: 'menu', label: 'القائمة', icon: '☰' },
];

export default function BottomNav({ active, onNavigate }: { active: TabKey; onNavigate: (t: TabKey) => void }) {
  return (
    <View style={styles.bar}>
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Pressable key={t.key} style={styles.item} onPress={() => onNavigate(t.key)}>
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Text style={[styles.icon, isActive && { color: colors.orange }]}>{t.icon}</Text>
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row-reverse',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 8,
    paddingBottom: 14,
  },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  iconWrap: { paddingHorizontal: 14, paddingVertical: 4, borderRadius: 20 },
  iconWrapActive: { backgroundColor: colors.orangeSoft },
  icon: { fontSize: 18, color: colors.gray },
  label: { fontSize: 11, color: colors.gray },
  labelActive: { color: colors.orange, fontWeight: '700' },
});
