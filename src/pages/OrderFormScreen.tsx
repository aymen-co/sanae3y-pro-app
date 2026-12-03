import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/colors';
import { categories } from '../data/categories';

export default function OrderFormScreen({ categoryId, onBack, onDone }: {
  categoryId: string;
  onBack: () => void;
  onDone: () => void;
}) {
  const category = categories.find((c) => c.id === categoryId) ?? categories[0];
  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState('');
  const [price, setPrice] = useState('');

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>{category.label}</Text>
        <Pressable onPress={step === 2 ? () => setStep(1) : onBack} style={styles.backButton}>
          <Text style={styles.backChevron}>›</Text>
        </Pressable>
      </View>

      <View style={styles.progress}>
        {[1, 2, 3].map((i) => (
          <View key={i} style={[styles.segment, i <= step && styles.segmentActive]} />
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 30 }}>
        <View style={styles.stepRow}>
          <Text style={styles.stepTitle}>{step === 1 ? 'تفاصيل إضافية' : 'الصور والفيديو'}</Text>
          <Text style={styles.stepCount}>الخطوة {step} من 3</Text>
        </View>

        {step === 1 ? (
          <>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}><Text>📋</Text></View>
                <Text style={styles.cardTitle}>توضيح اكثر للمهمة المطلوبة</Text>
              </View>
              <TextInput
                style={styles.textarea}
                multiline
                placeholder="أدخل تفاصيل إضافية عن المهمة..."
                placeholderTextColor={colors.grayLight}
                value={details}
                onChangeText={setDetails}
              />
              <Text style={styles.optionalLabel}>تسجيل صوتي (اختياري)</Text>
              <Pressable style={styles.recordButton}>
                <Text style={styles.recordButtonText}>🎤 اضغط للتسجيل</Text>
              </Pressable>
            </View>

            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardIcon}><Text>💵</Text></View>
                <Text style={styles.cardTitle}>السعر</Text>
              </View>
              <Text style={styles.minPrice}>بدءا من {category.minPrice} جنيه</Text>
              <TextInput
                style={styles.input}
                placeholder="أدخل السعر"
                placeholderTextColor={colors.grayLight}
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />
            </View>
          </>
        ) : (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIcon}><Text>🖼</Text></View>
              <Text style={styles.cardTitle}>الصور والفيديوهات (اختياري)</Text>
            </View>
            <Text style={styles.mediaHint}>اضف صور او فيديوهات توضيحية لتسهيل فهم المهمة</Text>
            <View style={styles.mediaBox}>
              <View style={styles.plusCircle}>
                <Text style={{ color: '#fff', fontSize: 22, fontWeight: '700' }}>+</Text>
              </View>
              <Text style={styles.mediaCount}>0/5</Text>
            </View>
            <Text style={styles.mediaNote}>يمكنك إضافة حتى 5 صور او فيديوهات</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step === 2 && (
          <Pressable style={styles.backOutline} onPress={() => setStep(1)}>
            <Text style={styles.backOutlineText}>العودة</Text>
          </Pressable>
        )}
        <Pressable style={styles.nextButton} onPress={() => (step === 1 ? setStep(2) : onDone())}>
          <Text style={styles.nextButtonText}>التالي</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.page, paddingTop: 56 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 17, fontWeight: '800', color: colors.navy },
  backButton: { position: 'absolute', right: 16, top: -4, padding: 6 },
  backChevron: { fontSize: 26, color: colors.gray, fontWeight: '600' },
  progress: { flexDirection: 'row-reverse', gap: 6, paddingHorizontal: 16, marginTop: 14 },
  segment: { flex: 1, height: 4, borderRadius: 2, backgroundColor: '#EDE4D9' },
  segmentActive: { backgroundColor: colors.orange },
  stepRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  stepTitle: { fontSize: 18, fontWeight: '800', color: colors.navy },
  stepCount: { fontSize: 13, color: colors.gray },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: { flexDirection: 'row-reverse', alignItems: 'center', gap: 10, marginBottom: 14 },
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.peachIcon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.navy },
  textarea: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    minHeight: 90,
    padding: 14,
    fontSize: 14,
    color: colors.text,
    textAlign: 'right',
    textAlignVertical: 'top',
    marginBottom: 14,
  },
  optionalLabel: { textAlign: 'right', fontSize: 13, color: colors.text, marginBottom: 10 },
  recordButton: {
    borderWidth: 1.5,
    borderColor: colors.blue,
    backgroundColor: colors.blueSoft,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  recordButtonText: { color: colors.blue, fontSize: 15, fontWeight: '700' },
  minPrice: { textAlign: 'right', fontSize: 13, color: colors.gray, marginBottom: 10 },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.text,
    textAlign: 'right',
  },
  mediaHint: { textAlign: 'center', fontSize: 13, color: colors.gray, marginBottom: 16 },
  mediaBox: {
    borderWidth: 1,
    borderColor: '#F0D9C4',
    backgroundColor: '#FFF8F1',
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 26,
    marginBottom: 12,
  },
  plusCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  mediaCount: { fontSize: 13, color: colors.gray },
  mediaNote: { textAlign: 'center', fontSize: 12, color: colors.gray },
  footer: { flexDirection: 'row-reverse', gap: 12, padding: 16 },
  nextButton: { flex: 1, backgroundColor: colors.orange, borderRadius: 14, paddingVertical: 15, alignItems: 'center' },
  nextButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  backOutline: { flex: 1, borderWidth: 1, borderColor: colors.grayLight, borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  backOutlineText: { color: colors.text, fontSize: 15, fontWeight: '700' },
});
