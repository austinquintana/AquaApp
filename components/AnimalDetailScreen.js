import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, SafeAreaView, StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { STATUS_CONFIG, toOriginalUrl } from '../data/aquariumData';

const INFO_SECTIONS = [
  { key: 'diet',                icon: '🍽️', label: 'Diet'           },
  { key: 'environment',         icon: '🌍', label: 'Natural Habitat' },
  { key: 'conservationMessage', icon: '🌿', label: 'Conservation'    },
  { key: 'funFact',             icon: '💡', label: 'Fun Fact'        },
];

export default function AnimalDetailScreen({ route, navigation }) {
  const { animal, habitatColor, habitatName } = route.params;
  const [imgError, setImgError] = useState(false);

  React.useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const sc = STATUS_CONFIG[animal.status] || { bg: '#888', text: '#FFF' };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Hero — full-bleed photo with gradient overlay */}
        <View style={styles.hero}>
          {!imgError && animal.image ? (
            <Image
              source={{ uri: toOriginalUrl(animal.image) }}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <View style={[StyleSheet.absoluteFill, { backgroundColor: habitatColor, alignItems: 'center', justifyContent: 'center' }]}>
              <Text style={{ fontSize: 80 }}>{animal.emoji}</Text>
            </View>
          )}

          {/* Top fade for back button readability */}
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'transparent']}
            style={styles.topFade}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Bottom gradient for name/status readability */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.82)']}
            style={styles.bottomFade}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
          />

          {/* Back button — top left */}
          <SafeAreaView style={styles.navRow}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={styles.backText}>‹  {habitatName}</Text>
            </TouchableOpacity>
          </SafeAreaView>

          {/* Name + status — bottom left */}
          <View style={styles.heroBottom}>
            <Text style={styles.heroName}>{animal.commonName}</Text>
            <Text style={styles.heroSci}>{animal.scientificName}</Text>
            <View style={[styles.statusPill, { backgroundColor: sc.bg }]}>
              <Text style={[styles.statusLabel, { color: sc.text }]}>{animal.status}</Text>
            </View>
          </View>
        </View>

        {/* Info cards */}
        <View style={styles.body}>
          {INFO_SECTIONS.map((section) => {
            const value = animal[section.key];
            if (!value) return null;
            return (
              <View key={section.key} style={styles.infoCard}>
                <View style={styles.infoHeader}>
                  <Text style={styles.infoIcon}>{section.icon}</Text>
                  <Text style={styles.infoLabel}>{section.label.toUpperCase()}</Text>
                </View>
                <Text style={styles.infoText}>{value}</Text>
              </View>
            );
          })}

          <View style={[styles.cta, { borderLeftColor: habitatColor }]}>
            <Text style={styles.ctaTitle}>Make a Difference</Text>
            <Text style={styles.ctaText}>
              Every choice you make — from the food you eat to the products you
              buy — affects wildlife health worldwide. Small daily actions add up
              to massive change for species like the {animal.commonName}.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F0F8FC',
  },
  scroll: {
    paddingBottom: 40,
  },
  hero: {
    height: 320,
    backgroundColor: '#111',
  },
  topFade: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 100,
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: 160,
  },
  navRow: {
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 36 : 8,
  },
  backText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
  },
  heroBottom: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
  },
  heroName: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  heroSci: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    fontStyle: 'italic',
    marginTop: 3,
  },
  statusPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 10,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  body: {
    padding: 14,
    gap: 12,
  },
  infoCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    ...Platform.select({
      ios: { shadowColor: '#0A2540', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
      android: { elevation: 3 },
      default: { shadowColor: '#0A2540', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
    }),
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoIcon: {
    fontSize: 17,
    marginRight: 8,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5A7080',
    letterSpacing: 1,
  },
  infoText: {
    fontSize: 15,
    color: '#1B2B3A',
    lineHeight: 22,
  },
  cta: {
    backgroundColor: '#E8F6FB',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
    marginTop: 2,
  },
  ctaTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B2B3A',
    marginBottom: 6,
  },
  ctaText: {
    fontSize: 14,
    color: '#5A7080',
    lineHeight: 21,
  },
});
