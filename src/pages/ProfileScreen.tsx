import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/colors';
import Avatar from '../components/Avatar';
import { useSession } from '../api/session';

function Row({ icon, label, danger }: { icon: string; label: string; danger?: boolean }) {
  return (
    <Pressable style={styles.row}>
      <Text style={styles.rowChevron}>‹</Text>
      <Text style={[styles.rowLabel, danger && { color: '#D33' }]}>{label}</Text>
      <View style={styles.rowIcon}>
        <Text style={{ fontSize: 15 }}>{icon}</Text>
      </View>
    </Pressable>
  );
}

export default function ProfileScreen({ onBack }: { onBack: () => void }) {
  const session = useSession();
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>الملف الشخصي</Text>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Text style={styles.backChevron}>›</Text>
        </Pressable>
      </View>

      <View style={styles.identityCard}>
        <View style={styles.identityRow}>
          <Avatar size={64} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{session ? session.user.name : 'زائر'}</Text>
            <Text style={styles.phone}>{session ? session.user.phone : ''}</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>نقاط الولاء</Text>
      <View style={styles.card}>
        <View style={styles.loyaltyTop}>
          <View style={styles.badgeChip}>
            <Text style={styles.badgeChipText}>برونزي</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.loyaltyLabel}>رصيد نقاطك</Text>
            <Text style={styles.loyaltyValue}>0 نقطة</Text>
          </View>
          <View style={styles.rowIcon}>
            <Text style={{ fontSize: 16 }}>🏅</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.loyaltyHint}>اجمع 101 نقطة كمان عشان توصل لـ فضي</Text>
      </View>

      <Text style={styles.sectionTitle}>دعوة صديق</Text>
      <View style={styles.card}>
        <View style={styles.referralBox}>
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <Text style={styles.referralAction}>📤 مشاركة</Text>
            <Text style={[styles.referralAction, { color: colors.orange }]}>📋 نسخ</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.referralLabel}>كود الإحالة</Text>
            <Text style={styles.referralCode}>DEMO1234</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: colors.blueSoft }]}>
            <Text style={[styles.statNumber, { color: colors.blue }]}>0</Text>
            <Text style={styles.statLabel}>إجمالي الدعوات</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.greenSoft }]}>
            <Text style={[styles.statNumber, { color: colors.green }]}>0</Text>
            <Text style={styles.statLabel}>تمت مكافأتها</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FBF3E0' }]}>
            <Text style={[styles.statNumber, { color: '#B8860B' }]}>0</Text>
            <Text style={styles.statLabel}>قيد الانتظار</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>الحساب والأمان</Text>
      <View style={styles.card}>
        <Row icon="✏️" label="تعديل الملف الشخصي" />
        <Row icon="🔒" label="تغيير كلمة المرور" />
        <Row icon="🗑" label="حذف الحساب" danger />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page, paddingTop: 56, paddingHorizontal: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: colors.navy },
  backButton: { position: 'absolute', right: 0, top: -4, padding: 6 },
  backChevron: { fontSize: 26, color: colors.gray, fontWeight: '600' },
  identityCard: {
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 20,
  },
  identityRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 14 },
  name: { fontSize: 17, fontWeight: '800', color: colors.navy, textAlign: 'right' },
  phone: { fontSize: 13, color: colors.gray, textAlign: 'right', marginTop: 3 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.navy, textAlign: 'right', marginBottom: 10 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  loyaltyTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  badgeChip: {
    backgroundColor: colors.blueSoft,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  badgeChipText: { color: colors.blue, fontSize: 13, fontWeight: '700' },
  loyaltyLabel: { textAlign: 'right', fontSize: 12, color: colors.gray },
  loyaltyValue: { textAlign: 'right', fontSize: 15, fontWeight: '800', color: colors.navy, marginTop: 2 },
  progressTrack: { height: 6, borderRadius: 3, backgroundColor: '#F3E7DA', marginBottom: 10 },
  progressFill: { width: '3%', height: 6, borderRadius: 3, backgroundColor: colors.orange },
  loyaltyHint: { textAlign: 'center', fontSize: 12, color: colors.gray },
  referralBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF8F1',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  referralLabel: { fontSize: 11, color: colors.gray },
  referralCode: { fontSize: 17, fontWeight: '800', color: colors.navy, marginTop: 2 },
  referralAction: { fontSize: 13, fontWeight: '700', color: colors.blue },
  statsRow: { flexDirection: 'row-reverse', gap: 10 },
  statCard: { flex: 1, borderRadius: 14, alignItems: 'center', paddingVertical: 12 },
  statNumber: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 11, color: colors.gray, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12 },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.peachIcon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { flex: 1, textAlign: 'right', fontSize: 14, color: colors.text, fontWeight: '600' },
  rowChevron: { color: colors.grayLight, fontSize: 20, fontWeight: '600' },
});
