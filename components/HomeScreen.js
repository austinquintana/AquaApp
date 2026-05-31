import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, SafeAreaView, StatusBar, Platform, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { HABITATS, toOriginalUrl } from '../data/aquariumData';

const HEADER_BG = '#003049';
const { width: SCREEN_W } = Dimensions.get('window');
const SIDE_PAD = 16;
const GAP = 10;
const CARD_W = (SCREEN_W - SIDE_PAD * 2 - GAP) / 2;
const CARD_H = CARD_W * 0.7;

function HabitatCard({ habitat, onPress }) {
  const [imgError, setImgError] = useState(false);

  return (
    <TouchableOpacity
      style={[styles.card, { width: CARD_W, height: CARD_H }]}
      activeOpacity={0.88}
      onPress={onPress}
    >
      {/* Full-bleed photo */}
      {!imgError && habitat.coverImage ? (
        <Image
          source={{ uri: toOriginalUrl(habitat.coverImage) }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: habitat.color, alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={{ fontSize: 48 }}>{habitat.emoji}</Text>
        </View>
      )}

      {/* Gradient overlay — transparent top → dark bottom */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.75)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0.3 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Exhibit name at bottom-left */}
      <Text style={styles.cardName}>{habitat.name}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const renderCard = ({ item, index }) => {
    const isLeftCol = index % 2 === 0;
    return (
      <HabitatCard
        habitat={item}
        onPress={() => navigation.navigate('Habitat', { habitat: item })}
      />
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={HEADER_BG} />

      <View style={[styles.header, { backgroundColor: HEADER_BG }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backText}>‹  Home</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.mapBtn}
            onPress={() => navigation.navigate('Map')}
            activeOpacity={0.8}
          >
            <Text style={styles.mapBtnEmoji}>🗺️</Text>
            <Text style={styles.mapBtnText}>Map</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.headerTitle}>Explore Exhibits</Text>
        <Text style={styles.headerSub}>Select an exhibit to explore its animals</Text>
      </View>

      <FlatList
        data={HABITATS}
        keyExtractor={(h) => h.id}
        renderItem={renderCard}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.sectionLabel}>ANIMAL HABITATS</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#111',
  },
  header: {
    paddingTop: Platform.OS === 'android' ? 12 : 8,
    paddingBottom: 18,
    paddingHorizontal: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  backBtn: {
    flexShrink: 0,
  },
  backText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    fontWeight: '500',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  mapBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  mapBtnEmoji: {
    fontSize: 14,
  },
  mapBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '600',
  },
  headerSub: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
    marginTop: 6,
  },
  grid: {
    paddingHorizontal: SIDE_PAD,
    paddingTop: 14,
    paddingBottom: 36,
    gap: GAP,
  },
  row: {
    gap: GAP,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#aaa',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  card: {
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  cardName: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
  },
});
