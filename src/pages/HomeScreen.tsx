import React from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { bannerImage } from '../assets/images';
import Avatar from '../components/Avatar';
import { useCategories } from '../api';
import { useSession } from '../api/session';

export default function HomeScreen({ onShowAllCategories, onPickCategory }: {
  onShowAllCategories: () => void;
  onPickCategory: (id: string) => void;
}) {
  const categories = useCategories();
  const session = useSession();
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 24 }}>
      <View style={styles.header}>
        <View style={styles.userBlock}>
          <Avatar size={54} />
          <View>
            <Text style={styles.greeting}>👋 مساء الخير</Text>
            <Text style={styles.userName}>{session ? session.user.name : 'زائر'}</Text>
          </View>
        </View>
        <View style={styles.bellWrap}>
          <Text style={{ fontSize: 20 }}>🔔</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </View>
      </View>

      <View style={styles.bannerWrap}>
        <Image source={{ uri: bannerImage }} style={styles.banner} resizeMode="cover" />
      </View>
      <View style={styles.dots}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View key={i} style={[styles.dot, i === 4 && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.sectionTitleRow}>
        <View style={styles.sectionBar} />
        <Text style={styles.sectionTitle}>الأقسام</Text>
      </View>
      <View style={styles.twoCards}>
        <Pressable style={styles.bigCard} onPress={onShowAllCategories}>
          <View style={[styles.bigCardIcon, { backgroundColor: colors.orange }]}>
            <Text style={{ fontSize: 22, color: '#fff' }}>🛠</Text>
          </View>
          <Text style={styles.bigCardTitle}>الصنايعي</Text>
          <Text style={styles.bigCardSub}>ابحث عن أفضل الصنايعي</Text>
        </Pressable>
        <View style={styles.bigCard}>
          <View style={[styles.bigCardIcon, { backgroundColor: colors.blue }]}>
            <Text style={{ fontSize: 22, color: '#fff' }}>🏪</Text>
          </View>
          <Text style={styles.bigCardTitle}>المحلات</Text>
          <Text style={styles.bigCardSub}>تصفّح المحلات المتاحة</Text>
        </View>
      </View>

      <View style={styles.rowBetween}>
        <View style={styles.sectionTitleRow}>
          <View style={styles.sectionBar} />
          <Text style={styles.sectionTitle}>أقسام الخدمات</Text>
        </View>
        <Pressable onPress={onShowAllCategories}>
          <Text style={styles.showAll}>عرض الكل</Text>
        </Pressable>
      </View>

      <View style={styles.catsRow}>
        {categories.filter((c) => c.id !== 'store').slice(0, 5).map((c) => (
          <Pressable key={c.id} style={styles.catItem} onPress={() => onPickCategory(c.id)}>
            <Image source={{ uri: c.image }} style={styles.catImage} />
            <Text style={styles.catLabel}>{c.label}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page },
  header: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 14,
  },
  userBlock: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10 },
  greeting: { fontSize: 13, color: colors.gray, textAlign: 'right' },
  userName: { fontSize: 18, fontWeight: '800', color: colors.navy, textAlign: 'right' },
  bellWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.orange,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  bannerWrap: { marginHorizontal: 16, borderRadius: 18, overflow: 'hidden' },
  banner: { width: '100%', height: 190 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 5, marginTop: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#E4D8CC' },
  dotActive: { width: 18, backgroundColor: colors.orange },
  sectionTitleRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8, marginTop: 18, marginBottom: 12, paddingHorizontal: 16 },
  sectionBar: { width: 4, height: 18, borderRadius: 2, backgroundColor: colors.orange },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: colors.navy },
  twoCards: { flexDirection: 'row-reverse', gap: 12, paddingHorizontal: 16 },
  bigCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    paddingVertical: 20,
    gap: 6,
  },
  bigCardIcon: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  bigCardTitle: { fontSize: 15, fontWeight: '800', color: colors.navy },
  bigCardSub: { fontSize: 11, color: colors.gray },
  rowBetween: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', paddingLeft: 16 },
  showAll: { color: colors.orange, fontSize: 13, fontWeight: '700' },
  catsRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 4 },
  catItem: { alignItems: 'center', width: 76 },
  catImage: { width: 72, height: 72, borderRadius: 36 },
  catLabel: { marginTop: 6, fontSize: 12, color: colors.text, textAlign: 'center' },
});
