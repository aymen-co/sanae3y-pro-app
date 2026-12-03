import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/colors';
import { useOrders, cancelOrder, type Order } from '../api';
import { useCategories } from '../api';
import { useSession } from '../api/session';

type MainTab = 'current' | 'history';
type HistoryTab = 'done' | 'canceled';

function OrderCard({ order, categoryLabel, onCancel }: {
  order: Order;
  categoryLabel: string;
  onCancel?: (id: number) => void;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>#{order.id}</Text>
        <Text style={styles.orderCategory}>{categoryLabel}</Text>
      </View>
      <Text style={styles.orderDetails} numberOfLines={2}>{order.details}</Text>
      <View style={styles.orderFooter}>
        {order.status === 'current' && onCancel ? (
          <Pressable
            style={[styles.cancelButton, busy && { opacity: 0.6 }]}
            disabled={busy}
            onPress={async () => {
              setBusy(true);
              try {
                await cancelOrder(order.id);
                onCancel(order.id);
              } catch {
                // keep the card as-is; the next reload will show the real state
              } finally {
                setBusy(false);
              }
            }}
          >
            <Text style={styles.cancelButtonText}>{busy ? 'جاري الإلغاء...' : 'إلغاء الطلب'}</Text>
          </Pressable>
        ) : (
          <Text style={styles.orderStatusChip}>
            {order.status === 'completed' ? 'مكتمل' : order.status === 'canceled' ? 'ملغي' : 'جاري'}
          </Text>
        )}
        {order.price != null && <Text style={styles.orderPrice}>{order.price} جنيه</Text>}
      </View>
    </View>
  );
}

export default function OrdersScreen({ onNewOrder }: { onNewOrder: () => void }) {
  const [tab, setTab] = useState<MainTab>('current');
  const [historyTab, setHistoryTab] = useState<HistoryTab>('done');
  const session = useSession();
  const categories = useCategories();

  const status: 'current' | 'completed' | 'canceled' =
    tab === 'current' ? 'current' : historyTab === 'done' ? 'completed' : 'canceled';
  const { orders, loading, reload } = useOrders(status);

  const categoryLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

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

      {!session || orders.length === 0 ? (
        <ScrollView contentContainerStyle={styles.emptyWrap}>
          <View style={styles.emptyIconCircle}>
            <Text style={{ fontSize: 34 }}>📋</Text>
          </View>
          <Text style={styles.emptyTitle}>
            {!session
              ? 'سجل الدخول لعرض طلباتك'
              : loading
                ? 'جاري التحميل...'
                : tab === 'current'
                  ? 'لا توجد طلبات حالية'
                  : historyTab === 'done'
                    ? 'لا توجد طلبات مكتملة'
                    : 'لا توجد طلبات ملغية'}
          </Text>
          <Text style={styles.emptySub}>
            {!session
              ? 'طلباتك محفوظة على حسابك. سجل الدخول من شاشة البداية ثم عد هنا.'
              : tab === 'current'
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
      ) : (
        <ScrollView contentContainerStyle={styles.listWrap}>
          {orders.map((o) => (
            <OrderCard key={o.id} order={o} categoryLabel={categoryLabel(o.categoryId)} onCancel={() => reload()} />
          ))}
        </ScrollView>
      )}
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
  listWrap: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 30, gap: 12 },
  orderCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  orderHeader: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  orderCategory: { fontSize: 15, fontWeight: '800', color: colors.navy },
  orderId: { fontSize: 12, color: colors.gray },
  orderDetails: { fontSize: 13, color: colors.text, textAlign: 'right', marginBottom: 10, lineHeight: 19 },
  orderFooter: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center' },
  orderPrice: { fontSize: 14, fontWeight: '700', color: colors.orange },
  orderStatusChip: { fontSize: 12, fontWeight: '700', color: colors.gray },
  cancelButton: {
    borderWidth: 1,
    borderColor: '#E7B6B6',
    backgroundColor: '#FBEBEB',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  cancelButtonText: { color: '#C0392B', fontSize: 12, fontWeight: '700' },
});
