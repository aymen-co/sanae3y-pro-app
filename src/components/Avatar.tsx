import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Person silhouette on an orange-to-blue gradient, like the public app.
export default function Avatar({ size = 56 }: { size?: number }) {
  const head = size * 0.32;
  const body = size * 0.55;
  return (
    <LinearGradient
      colors={['#F2630F', '#1A4E9E']}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}
    >
      <View style={[styles.head, { width: head, height: head, borderRadius: head / 2, top: size * 0.2 }]} />
      <View
        style={[
          styles.body,
          {
            width: body,
            height: body,
            borderTopLeftRadius: body / 2,
            borderTopRightRadius: body / 2,
            bottom: -size * 0.04,
          },
        ]}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  head: { backgroundColor: '#2A2118', position: 'absolute' },
  body: { backgroundColor: '#2A2118', position: 'absolute' },
});
