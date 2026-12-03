import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/colors';

type MainTab = 'current' | 'history';
type HistoryTab = 'done' | 'canceled';

export default function OrdersScreen({ onNewOrder }: { onNewOrder: () => void }) {
  const [tab, setTab] = useState<MainTab>('history');
  const [historyTab, setHistoryTab] = useState<HistoryTab>('done');

  return (
    <View style={styles.page}>
      <Text style={styles.title}>الطلبات</Text>

      <View style={styles.toggle}>
        <Pressable style={[styles.toggleItem, tab === 'current' && styles.toggleActive]} onPress={() => setTab('current')}>
          <Text style={[styles.toggleText, tab === 'current' && styles.toggleTextActive]}>طلباتك الحالية</Text>
        </Pressable>
        <Pressable style={[styles.toggleItem, tab === 'history' && styles.toggleActive]} onPress={() => setTab('history')}>
          <Text style={[styles.toggleText, tab === 'history' && styles.toggleTextActive]}>السجل</Text>
        </Pressable>
      </View>

      {tab === 'history' && (
        <View style={[styles.toggle, { marginTop: 10 }]}>
          <Pressable style={[styles.toggleItem, historyTab === 'done' && styles.toggleActive]} onPress={() => setHistoryTab('done')}>
            <Text style={[styles.toggleText, historyTab === 'done' && styles.toggleTextActive]}>مكتمل</Text>
          </Pressable>
          <Pressable style={[styles.toggleItem, historyTab === 'canceled' && styles.toggleActive]} onPress={() => setHistoryTab('canceled')}>
            <Text style={[styles.toggleText, historyTab === 'canceled' && styles.toggleTextActive]}>ملغي</Text>
          </Pressable>
        </View>
      )}

      <ScrollView contentContainerStyle={styles.emptyWrap}>
        <View style={styles.emptyIconCircle}>
          <Text style={{ fontSize: 34 }}>📋</Text>
        </View>
        <Text style={styles.emptyTitle}>
          {tab === 'current' ? 'لا توجد طلبات حالية' : historyTab === 'done' ? 'لا توجد طلبات مكتملة' : 'لا توجد طلبات ملغية'}
        </Text>
        <Text style={styles.emptySub}>
          {tab === 'current'
            ? 'اطلب خدمة الآن وسوف تظهر طلباتك الجارية هنا.'
            : historyTab === 'done'
              ? 'الطلبات التي أُنجزت بنجاح ستظهر في هذا السجل.'
              : 'الطلبات التي تم إلغاؤها ستظهر في هذا السجل.'}
        </Text>
        {tab === 'history' && (
          <Pressable style={styles.primaryButton} onPress={() => setTab('current')}>
            <Text style={styles.primaryButtonText}>عرض الطلبات الحالية</Text>
          </Pressable>
        )}
        <Pressable style={styles.outlineButton} onPress={onNewOrder}>
          <Text style={styles.outlineButtonText}>اطلب خدمة الآن</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page, paddingTop: 56 },
  title: { textAlign: 'center', fontSize: 17, fontWeight: '800', color: colors.navy, marginBottom: 16 },
  toggle: {
    flexDirection: 'row-reverse',
    backgroundColor: '#F1ECE5',
    borderRadius: 26,
    marginHorizontal: 16,
    padding: 4,
  },
  toggleItem: { flex: 1, paddingVertical: 10, borderRadius: 22, alignItems: 'center' },
  toggleActive: { backgroundColor: colors.blue },
  toggleText: { fontSize: 14, fontWeight: '700', color: colors.gray },
  toggleTextActive: { color: '#fff' },
  emptyWrap: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 60 },
  emptyIconCircle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.orangeSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: colors.navy, marginBottom: 8 },
  emptySub: { fontSize: 13, color: colors.gray, textAlign: 'center', marginBottom: 26, lineHeight: 20 },
  primaryButton: {
    backgroundColor: colors.orange,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    alignSelf: 'stretch',
    marginBottom: 12,
  },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  outlineButton: {
    borderWidth: 1,
    borderColor: colors.grayLight,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  outlineButtonText: { color: colors.blue, fontSize: 15, fontWeight: '700' },
});
