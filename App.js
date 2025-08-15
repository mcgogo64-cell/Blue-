import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎧 bluEQ</Text>
      <Text style={styles.subtitle}>Expo (React Native) başlangıç projesi</Text>

      <View style={styles.card}>
        <Text style={styles.text}>
          Bu proje APK üretmek için hazırdır. GitHub'a yükleyip Expo EAS Build ile Android APK çıkarabilirsin.
        </Text>
        <Text style={styles.textSmall}>
          Not: Sistem genel sesine müdahale için native modüller gerekir. Şimdilik bu proje başlangıç iskeletidir.
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => Linking.openURL('https://docs.expo.dev/build/introduction/')}>
        <Text style={styles.buttonText}>EAS Build Rehberi</Text>
      </TouchableOpacity>

      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1115',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16
  },
  title: {
    color: '#4da3ff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 6
  },
  subtitle: {
    color: '#9fb0d9',
    fontSize: 14,
    marginBottom: 16
  },
  card: {
    backgroundColor: '#151923',
    borderColor: '#222b3e',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    width: '100%'
  },
  text: { color: '#e8eefc', fontSize: 14, lineHeight: 20 },
  textSmall: { color: '#9fb0d9', fontSize: 12, marginTop: 8 },
  button: {
    backgroundColor: '#4da3ff',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12
  },
  buttonText: { color: '#0b1a2e', fontWeight: 'bold' }
});