import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  SafeAreaView, StatusBar, Platform, ScrollView, Dimensions,
} from 'react-native';

const { width: SCREEN_W } = Dimensions.get('window');
const HEADER_COLOR = '#003049';

// Aspect ratio observed from the floor plan images (~2.1 : 1 landscape)
const MAP_H = (SCREEN_W - 32) / 2.05;

const FLOORS = [
  {
    id: 1,
    label: '1st Floor',
    image: require('../assets/1stFloor.png'),
    areas: [
      { num: 1,  name: 'Journey to South America',       emoji: '🐊', isExhibit: true  },
      { num: 2,  name: 'Discover Utah',                  emoji: '🦦', isExhibit: true  },
      { num: 3,  name: 'Deep Sea Lab',                   emoji: '🪸', isExhibit: true  },
      { num: 4,  name: 'Penguin Research Station',        emoji: '🐧', isExhibit: true  },
      { num: 5,  name: 'Ocean Explorer',                 emoji: '🦈', isExhibit: true  },
      { num: 6,  name: 'Expedition Asia',                emoji: '🐆', isExhibit: true  },
      { num: 7,  name: 'Oceans Ballroom',                emoji: '🎉', isExhibit: false },
      { num: 8,  name: 'Islands Ballroom',               emoji: '🎉', isExhibit: false },
      { num: 9,  name: 'Reef Café',                      emoji: '☕', isExhibit: false },
      { num: 10, name: 'Prefunction',                    emoji: '🚪', isExhibit: false },
      { num: 11, name: 'Aquarium Lobby',                 emoji: '🏛️', isExhibit: false },
      { num: 12, name: "Tuki's Island: Play & Party Center", emoji: '🎮', isExhibit: false },
    ],
  },
  {
    id: 2,
    label: '2nd Floor',
    image: require('../assets/2ndFloor.png'),
    areas: [
      { num: 1,  name: 'Journey to South America (Upper)', emoji: '🐊', isExhibit: true  },
      { num: 4,  name: 'Penguin Research Station (Upper)', emoji: '🐧', isExhibit: true  },
      { num: 6,  name: 'Expedition Asia (Upper)',          emoji: '🐆', isExhibit: true  },
      { num: 11, name: 'Aquarium Lobby',                   emoji: '🏛️', isExhibit: false },
      { num: 12, name: "Tuki's Island: Play & Party Center", emoji: '🎮', isExhibit: false },
      { num: 13, name: 'Education & Events Space',         emoji: '📚', isExhibit: false },
    ],
  },
];

export default function MapScreen({ navigation }) {
  const [activeFloor, setActiveFloor] = useState(0);
  const floor = FLOORS[activeFloor];

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={HEADER_COLOR} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: HEADER_COLOR }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={styles.backText}>‹  Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Aquarium Map</Text>
        <View style={{ width: 48 }} />
      </View>

      {/* Floor tabs */}
      <View style={[styles.tabRow, { backgroundColor: HEADER_COLOR }]}>
        {FLOORS.map((f, i) => (
          <TouchableOpacity
            key={f.id}
            style={[styles.tab, activeFloor === i && styles.tabActive]}
            onPress={() => setActiveFloor(i)}
          >
            <Text style={[styles.tabText, activeFloor === i && styles.tabTextActive]}>
              {f.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Map image — pinch to zoom on iOS */}
        <ScrollView
          style={styles.mapScroll}
          contentContainerStyle={styles.mapContainer}
          maximumZoomScale={4}
          minimumZoomScale={1}
          centerContent
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          bouncesZoom
        >
          <Image
            source={floor.image}
            style={styles.mapImage}
            resizeMode="contain"
          />
        </ScrollView>

        <Text style={styles.zoomHint}>
          {Platform.OS === 'ios' ? 'Pinch to zoom · Drag to pan' : 'Scroll to explore the map'}
        </Text>

        {/* Legend */}
        <View style={styles.legend}>
          <Text style={styles.legendTitle}>MAP LEGEND</Text>

          <View style={styles.legendSection}>
            <Text style={styles.legendSectionLabel}>🐠  ANIMAL EXHIBITS</Text>
            {floor.areas.filter(a => a.isExhibit).map(area => (
              <View key={area.num} style={styles.legendRow}>
                <View style={[styles.numBadge, styles.numBadgeExhibit]}>
                  <Text style={styles.numTextExhibit}>{area.num}</Text>
                </View>
                <Text style={styles.areaEmoji}>{area.emoji}</Text>
                <Text style={styles.areaName}>{area.name}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <View style={styles.legendSection}>
            <Text style={styles.legendSectionLabel}>🏛️  AMENITIES & VENUES</Text>
            {floor.areas.filter(a => !a.isExhibit).map(area => (
              <View key={area.num} style={styles.legendRow}>
                <View style={[styles.numBadge, styles.numBadgeAmenity]}>
                  <Text style={styles.numTextAmenity}>{area.num}</Text>
                </View>
                <Text style={styles.areaEmoji}>{area.emoji}</Text>
                <Text style={[styles.areaName, styles.areaNameAmenity]}>{area.name}</Text>
              </View>
            ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 12 : 8,
    paddingBottom: 12,
  },
  backText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 15,
    fontWeight: '500',
    width: 48,
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: HEADER_COLOR,
  },
  scroll: {
    paddingBottom: 40,
  },
  mapScroll: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 4 },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8 },
    }),
  },
  mapContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapImage: {
    width: SCREEN_W - 32,
    height: MAP_H,
  },
  zoomHint: {
    textAlign: 'center',
    fontSize: 11,
    color: '#8A9BAC',
    marginTop: 8,
    marginBottom: 4,
    fontStyle: 'italic',
  },
  legend: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
      android: { elevation: 3 },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
    }),
  },
  legendTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5A7080',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  legendSection: {
    gap: 10,
  },
  legendSectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1B2B3A',
    marginBottom: 2,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  numBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  numBadgeExhibit: {
    backgroundColor: HEADER_COLOR,
  },
  numBadgeAmenity: {
    backgroundColor: '#E0EAF0',
  },
  numTextExhibit: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
  },
  numTextAmenity: {
    color: '#5A7080',
    fontSize: 12,
    fontWeight: '700',
  },
  areaEmoji: {
    fontSize: 16,
    width: 22,
  },
  areaName: {
    fontSize: 14,
    color: '#1B2B3A',
    fontWeight: '500',
    flex: 1,
  },
  areaNameAmenity: {
    color: '#5A7080',
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: '#E0EAF0',
    marginVertical: 14,
  },
});
