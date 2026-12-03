import React from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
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

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: 18 }}>
      <View style={styles.sectionTitleRow}>
        <View style={styles.sectionBar} />
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.card}>{children}</View>
    </View>
  );
}

export default function MenuScreen({ onProfile, onLogout }: { onProfile: () => void; onLogout: () => void }) {
  const session = useSession();
  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={styles.title}>القائمة</Text>

      <Pressable onPress={onProfile}>
        <LinearGradient
          colors={['#F2630F', '#1A4E9E']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.profileCard}
        >
          <Text style={styles.profileChevron}>‹</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>{session ? session.user.name : 'زائر'}</Text>
            <Text style={styles.profileSub}>اضغط لعرض ملفك الشخصي</Text>
          </View>
          <View style={styles.profileAvatar}>
            <Avatar size={56} />
          </View>
        </LinearGradient>
      </Pressable>

      <Section title="إعدادات التطبيق">
        <Row icon="🌐" label="اللغة" />
        <Row icon="☀️" label="المظهر" />
      </Section>

      <Section title="حول التطبيق">
        <Row icon="ℹ️" label="من نحن" />
        <Row icon="📄" label="الشروط والأحكام" />
        <Row icon="🛡️" label="سياسة الخصوصية" />
      </Section>

      <Section title="الدعم والحساب">
        <Row icon="🎧" label="المساعدة والدعم" />
        <Pressable onPress={onLogout}>
          <Row icon="🚪" label="تسجيل الخروج" danger />
        </Pressable>
      </Section>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page, paddingTop: 56, paddingHorizontal: 16 },
  title: { textAlign: 'right', fontSize: 17, fontWeight: '800', color: colors.navy, marginBottom: 16 },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
  },
  profileChevron: { color: 'rgba(255,255,255,0.85)', fontSize: 24, fontWeight: '600' },
  profileName: { color: '#fff', fontSize: 17, fontWeight: '800', textAlign: 'right' },
  profileSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12, textAlign: 'right', marginTop: 3 },
  profileAvatar: { borderRadius: 30, borderWidth: 2, borderColor: 'rgba(255,255,255,0.7)', overflow: 'hidden' },
  sectionTitleRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: 8, marginBottom: 10 },
  sectionBar: { width: 4, height: 18, borderRadius: 2, backgroundColor: colors.orange },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.navy },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, gap: 12 },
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
