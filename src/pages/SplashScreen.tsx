import React, { useEffect } from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../styles/colors';
import { logoImage } from '../assets/images';

export default function SplashScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <LinearGradient colors={['#FDF8F1', '#FBEBD7']} style={styles.container}>
      <Pressable onPress={onDone} style={styles.center}>
        <View style={styles.disc}>
          <View style={styles.ring}>
            <Image source={{ uri: logoImage }} style={styles.logo} />
          </View>
        </View>
        <Text style={styles.title}>صنايعي برو</Text>
        <Text style={styles.subtitle}>كل خدماتك في مكان واحد</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  disc: {
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  ring: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 7,
    borderColor: colors.orange,
    overflow: 'hidden',
  },
  logo: { width: '100%', height: '100%' },
  title: { marginTop: 36, fontSize: 34, fontWeight: '800', color: colors.orange },
  subtitle: { marginTop: 8, fontSize: 16, color: '#6B7280' },
});
