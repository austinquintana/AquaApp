import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, StatusBar, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const NAV_CARDS = [
  {
    icon: '🐠',
    title: 'Explore Exhibits',
    subtitle: 'Animals, habitats & conservation',
    route: 'Explore',
    accent: '#00B4D8',
  },
  {
    icon: '🎫',
    title: 'Buy Tickets',
    subtitle: 'Choose a date and reserve your visit',
    route: 'Tickets',
    accent: '#F77F00',
  },
  {
    icon: '📅',
    title: 'Daily Schedule',
    subtitle: 'Feeds, encounters & story times',
    route: 'Schedule',
    accent: '#2DC653',
  },
  {
    icon: '🗺️',
    title: 'Aquarium Map',
    subtitle: 'Find your way around both floors',
    route: 'Map',
    accent: '#9B72CF',
  },
];

export default function SplashScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#001824', '#002844', '#003F6B']}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#001824" />

        {/* Logo */}
        <View style={styles.logoSection}>
          <Text style={styles.logoEmoji}>🐋</Text>
          <Text style={styles.logoTop}>LIVING PLANET</Text>
          <Text style={styles.logoBottom}>AQUARIUM</Text>
          <View style={styles.divider} />
          <Text style={styles.location}>Draper, Utah</Text>
        </View>

        {/* Nav cards */}
        <View style={styles.cards}>
          {NAV_CARDS.map(card => (
            <TouchableOpacity
              key={card.route}
              style={styles.card}
              activeOpacity={0.82}
              onPress={() => navigation.navigate(card.route)}
            >
              <View style={[styles.iconWrap, { backgroundColor: card.accent + '28' }]}>
                <Text style={styles.cardIcon}>{card.icon}</Text>
              </View>
              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
              </View>
              <Text style={[styles.chevron, { color: card.accent }]}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.footer}>Open daily · 9 AM – 6 PM</Text>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
  },
  logoSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 8,
  },
  logoEmoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  logoTop: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 6,
    textAlign: 'center',
  },
  logoBottom: {
    color: '#00B4D8',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 8,
    textAlign: 'center',
    marginTop: 2,
  },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 1,
    marginVertical: 14,
  },
  location: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    letterSpacing: 1,
  },
  cards: {
    gap: 10,
    paddingBottom: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  cardIcon: { fontSize: 22 },
  cardText: { flex: 1 },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 12,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
    fontWeight: '300',
  },
  footer: {
    textAlign: 'center',
    color: 'rgba(255,255,255,0.3)',
    fontSize: 12,
    paddingBottom: 12,
    paddingTop: 4,
  },
});
