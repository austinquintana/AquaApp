import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, SafeAreaView, StatusBar, Platform, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { STATUS_CONFIG, toOriginalUrl } from '../data/aquariumData';

const { width: SCREEN_W } = Dimensions.get('window');
const SIDE_PAD = 16;
const GAP = 10;
const CARD_W = (SCREEN_W - SIDE_PAD * 2 - GAP) / 2;
const CARD_H = CARD_W * 0.7;

function AnimalCard({ animal, habitatColor, onPress }) {
  const [imgError, setImgError] = useState(false);
  const sc = STATUS_CONFIG[animal.status] || { bg: '#888', text: '#FFF' };

  return (
    <TouchableOpacity
      style={[styles.card, { width: CARD_W, height: CARD_H }]}
      activeOpacity={0.88}
      onPress={onPress}
    >
      {/* Full-bleed photo */}
      {!imgError && animal.image ? (
        <Image
          source={{ uri: toOriginalUrl(animal.image) }}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: habitatColor, alignItems: 'center', justifyContent: 'center' }]}>
          <Text style={{ fontSize: 48 }}>{animal.emoji}</Text>
        </View>
      )}

      {/* Gradient */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.78)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0.35 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Status dot */}
      <View style={[styles.statusDot, { backgroundColor: sc.bg }]} />

      {/* Animal name at bottom-left */}
      <View style={styles.nameBlock}>
        <Text style={styles.animalName} numberOfLines={2}>{animal.commonName}</Text>
        <Text style={styles.animalSci} numberOfLines={1}>{animal.scientificName}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function HabitatScreen({ route, navigation }) {
  const { habitat } = route.params;

  React.useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const renderAnimal = ({ item }) => (
    <AnimalCard
      animal={item}
      habitatColor={habitat.color}
      onPress={() => navigation.navigate('AnimalDetail', {
        animal: item,
        habitatColor: habitat.color,
        habitatName: habitat.name,
      })}
    />
  );

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={habitat.color} />

      {/* Exhibit header */}
      <View style={[styles.header, { backgroundColor: habitat.color }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={styles.backText}>‹  All Exhibits</Text>
        </TouchableOpacity>
        <Text style={styles.headerEmoji}>{habitat.emoji}</Text>
        <Text style={styles.headerName}>{habitat.name}</Text>
        <Text style={styles.headerTagline}>{habitat.tagline}</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{habitat.animals.length} species in this exhibit</Text>
        </View>
      </View>

      <FlatList
        data={habitat.animals}
        keyExtractor={(a) => a.id}
        renderItem={renderAnimal}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Text style={styles.sectionLabel}>TAP AN ANIMAL TO LEARN MORE</Text>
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
    paddingBottom: 22,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  backText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 15,
    fontWeight: '500',
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: 6,
  },
  headerName: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
  },
  headerTagline: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 3,
  },
  headerBadge: {
    marginTop: 10,
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  headerBadgeText: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 12,
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: SIDE_PAD,
    paddingTop: 14,
    paddingBottom: 36,
    gap: GAP,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#999',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginTop: 2,
  },
  row: {
    gap: GAP,
  },
  card: {
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  statusDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  nameBlock: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    right: 12,
  },
  animalName: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 17,
  },
  animalSci: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 10,
    fontStyle: 'italic',
    marginTop: 2,
  },
});
