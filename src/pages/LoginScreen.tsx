import React, { useState } from 'react';
import { View, Text, TextInput, Image, Pressable, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import { logoImage } from '../assets/images';
import { login, register } from '../api/session';

export default function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    setError('');
    if (mode === 'register' && name.trim().length < 2) {
      setError('أدخل اسمك لإنشاء الحساب.');
      return;
    }
    if (phone.trim().length < 8) {
      setError('أدخل رقم هاتف صحيح.');
      return;
    }
    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'register') await register(name.trim(), phone, password);
      else await login(phone, password);
      onLogin();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'حدث خطأ غير متوقع.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={{ paddingBottom: 40 }}>
      <LinearGradient colors={['#F78A2C', '#F25C0C']} style={styles.header}>
        <View style={styles.logoRing}>
          <Image source={{ uri: logoImage }} style={styles.logo} />
        </View>
        <Text style={styles.headerTitle}>{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}</Text>
        <Text style={styles.headerSub}>
          {mode === 'login' ? 'أدخل رقم هاتفك وكلمة المرور للوصول إلى حسابك.' : 'أدخل بياناتك لإنشاء حساب جديد.'}
        </Text>
      </LinearGradient>

      <View style={styles.form}>
        {mode === 'register' && (
          <>
            <Text style={styles.label}>
              الاسم <Text style={{ color: 'red' }}>*</Text>
            </Text>
            <TextInput
              style={styles.nameInput}
              placeholder="أدخل اسمك"
              placeholderTextColor={colors.grayLight}
              value={name}
              onChangeText={setName}
            />
          </>
        )}
        <Text style={styles.label}>
          رقم الهاتف <Text style={{ color: 'red' }}>*</Text>
        </Text>
        <View style={styles.phoneRow}>
          <View style={styles.prefix}>
            <Text style={styles.prefixText}>⌄ +20</Text>
          </View>
          <TextInput
            style={styles.phoneInput}
            placeholder="1000000000"
            placeholderTextColor={colors.grayLight}
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        <Text style={styles.label}>كلمة المرور</Text>
        <View style={styles.passwordRow}>
          <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eye}>
            <Text style={{ fontSize: 16, color: colors.gray }}>{showPassword ? '👁' : '👁'}</Text>
          </Pressable>
          <TextInput
            style={styles.passwordInput}
            placeholder="أدخل كلمة المرور"
            placeholderTextColor={colors.grayLight}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <Pressable>
          <Text style={styles.forgot}>نسيت كلمة المرور؟</Text>
        </Pressable>

        {error !== '' && <Text style={styles.errorText}>{error}</Text>}

        <Pressable style={[styles.primaryButton, busy && { opacity: 0.6 }]} onPress={submit} disabled={busy}>
          <Text style={styles.primaryButtonText}>
            {busy ? 'جاري التحميل...' : mode === 'login' ? 'تسجيل الدخول' : 'إنشاء الحساب'}
          </Text>
        </Pressable>

        <Pressable onPress={() => { setError(''); setMode(mode === 'login' ? 'register' : 'login'); }}>
          <Text style={styles.signupRow}>
            {mode === 'login' ? 'ليس لديك حساب؟ ' : 'لديك حساب بالفعل؟ '}
            <Text style={styles.signupLink}>{mode === 'login' ? 'إنشاء حساب' : 'تسجيل الدخول'}</Text>
          </Text>
        </Pressable>

        <Pressable style={styles.guestButton} onPress={onLogin}>
          <Text style={styles.guestButtonText}>المتابعة كزائر</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.card },
  header: {
    paddingTop: 70,
    paddingBottom: 44,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  logoRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#fff',
    padding: 6,
    marginBottom: 18,
  },
  logo: { width: '100%', height: '100%', borderRadius: 42 },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#fff' },
  headerSub: { marginTop: 8, fontSize: 13, color: 'rgba(255,255,255,0.9)', textAlign: 'center' },
  form: { paddingHorizontal: 22, paddingTop: 26 },
  label: { textAlign: 'right', color: colors.text, fontSize: 14, fontWeight: '600', marginBottom: 8 },
  phoneRow: { flexDirection: 'row-reverse', gap: 10, marginBottom: 18 },
  prefix: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  prefixText: { color: colors.gray, fontSize: 14 },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.text,
    textAlign: 'left',
  },
  passwordRow: { flexDirection: 'row-reverse', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 12, marginBottom: 10 },
  eye: { paddingHorizontal: 14 },
  passwordInput: { flex: 1, paddingVertical: 12, paddingHorizontal: 14, fontSize: 14, color: colors.text, textAlign: 'right' },
  forgot: { textAlign: 'left', color: colors.orange, fontSize: 13, textDecorationLine: 'underline', marginBottom: 18 },
  primaryButton: {
    backgroundColor: colors.orange,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 18,
  },
  primaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  nameInput: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.text,
    textAlign: 'right',
    marginBottom: 18,
  },
  errorText: { textAlign: 'center', color: '#D33', fontSize: 13, marginBottom: 12 },
  signupRow: { textAlign: 'center', color: colors.text, fontSize: 14, marginBottom: 18 },
  signupLink: { color: colors.orange, fontWeight: '700', textDecorationLine: 'underline' },
  guestButton: {
    borderWidth: 1,
    borderColor: colors.grayLight,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  guestButtonText: { color: colors.text, fontSize: 15, fontWeight: '600' },
});
