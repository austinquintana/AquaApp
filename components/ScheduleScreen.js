import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  ScrollView, SafeAreaView, StatusBar, Platform,
} from 'react-native';

const HEADER_COLOR = '#003049';

const TYPE_CONFIG = {
  'Feed':       { bg: '#0077B6', label: '#FFF' },
  'Story Time': { bg: '#7B2D8B', label: '#FFF' },
  'Training':   { bg: '#C96A00', label: '#FFF' },
  'Encounter':  { bg: '#1A7A4A', label: '#FFF' },
};

const FILTERS = ['All', 'Feed', 'Encounter', 'Story Time', 'Training'];

const EVENTS = [
  {
    id: 1, time: '10:00 AM', title: 'Morning Penguin Feed',
    location: 'Penguin Research Station', duration: 20, type: 'Feed', emoji: '🐧',
    description: 'Watch our Gentoo and Macaroni penguins enjoy their first meal while keepers share fun penguin facts.',
  },
  {
    id: 2, time: '10:30 AM', title: 'Rainforest Story Time',
    location: 'Journey to South America', duration: 25, type: 'Story Time', emoji: '📖',
    description: 'An interactive Amazon adventure through story and up-close looks at dart frogs and rainforest animals. Ages 2–7.',
  },
  {
    id: 3, time: '11:00 AM', title: 'Shark Tank Dive & Feed',
    location: 'Ocean Explorer', duration: 20, type: 'Feed', emoji: '🦈',
    description: 'Our aquarists dive into the 300,000-gallon shark exhibit and feed nurse, zebra, blacktip, and grey reef sharks.',
  },
  {
    id: 4, time: '11:30 AM', title: 'River Otter Training',
    location: 'Discover Utah', duration: 15, type: 'Training', emoji: '🦦',
    description: 'See our river otters in positive reinforcement training — the same techniques keepers use for routine health check-ups.',
  },
  {
    id: 5, time: '12:00 PM', title: 'Stingray Feed',
    location: 'Ocean Explorer – Touch Pool', duration: 15, type: 'Feed', emoji: '🌊',
    description: 'Southern stingrays glide to the surface during a hand-feeding demonstration at the open touch pool.',
  },
  {
    id: 6, time: '12:30 PM', title: 'Penguin Encounter',
    location: 'Penguin Research Station', duration: 30, type: 'Encounter', emoji: '🐧',
    description: 'A behind-the-scenes meeting with our penguin colony. Limited availability — ask at Guest Services.',
    requiresBooking: true,
  },
  {
    id: 7, time: '1:00 PM', title: 'Deep Sea Story Time',
    location: 'Deep Sea Lab', duration: 25, type: 'Story Time', emoji: '📖',
    description: 'Explore the mysterious deep ocean through storytelling and get a close look at giant isopods, hagfish, and spider crabs.',
  },
  {
    id: 8, time: '1:30 PM', title: 'Asian Otter Training',
    location: 'Expedition Asia', duration: 15, type: 'Training', emoji: '🦦',
    description: "Watch Kai and Emmie — our Asian small-clawed otters — show off their agility and problem-solving skills.",
  },
  {
    id: 9, time: '2:00 PM', title: 'Expedition Asia Feed',
    location: 'Expedition Asia', duration: 20, type: 'Feed', emoji: '🐆',
    description: 'Afternoon feeding for our clouded leopards, binturong, and Asian arowana — some of the rarest animals at the aquarium.',
  },
  {
    id: 10, time: '2:30 PM', title: 'Diver Q&A Show',
    location: 'Ocean Explorer', duration: 25, type: 'Encounter', emoji: '🤿',
    description: 'An aquarist dives into the shark tank and answers guest questions via microphone, surrounded by sharks and sea turtles.',
  },
  {
    id: 11, time: '3:00 PM', title: 'Komodo Dragon Feed',
    location: 'Expedition Asia', duration: 15, type: 'Feed', emoji: '🦎',
    description: "Watch Raja, our Komodo dragon, receive his afternoon meal and learn about the world's most powerful lizard.",
  },
  {
    id: 12, time: '3:30 PM', title: 'River Otter Encounter',
    location: 'Discover Utah', duration: 30, type: 'Encounter', emoji: '🦦',
    description: 'A special close-up experience with our playful river otters. Great for families — ask at Guest Services.',
    requiresBooking: true,
  },
  {
    id: 13, time: '4:00 PM', title: 'Afternoon Penguin Feed',
    location: 'Penguin Research Station', duration: 20, type: 'Feed', emoji: '🐧',
    description: "The day's second penguin feeding — a great time to see the full colony active, swimming, and socialising.",
  },
  {
    id: 14, time: '4:30 PM', title: 'Ocean Explorer Story Time',
    location: 'Ocean Explorer Theater', duration: 25, type: 'Story Time', emoji: '📖',
    description: "The day's final story time, featuring ocean conservation themes and up-close looks at small ocean creatures.",
  },
  {
    id: 15, time: '5:00 PM', title: 'Closing Shark Feed',
    location: 'Ocean Explorer', duration: 20, type: 'Feed', emoji: '🦈',
    description: "The day's final shark feeding — a spectacular view of seven shark species from our 40-foot underwater tunnel.",
  },
];

const today = new Date();
const DATE_LABEL = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

function EventCard({ event }) {
  const [expanded, setExpanded] = useState(false);
  const tc = TYPE_CONFIG[event.type] || { bg: '#888', label: '#FFF' };

  return (
    <TouchableOpacity
      style={styles.eventCard}
      activeOpacity={0.88}
      onPress={() => setExpanded(e => !e)}
    >
      {/* Time column */}
      <View style={styles.timeCol}>
        <Text style={styles.timeText}>{event.time.replace(' AM','').replace(' PM','')}</Text>
        <Text style={styles.ampmText}>{event.time.includes('AM') ? 'AM' : 'PM'}</Text>
      </View>

      {/* Dot + line */}
      <View style={styles.timelineCol}>
        <View style={[styles.dot, { backgroundColor: tc.bg }]} />
        <View style={styles.line} />
      </View>

      {/* Content */}
      <View style={styles.eventContent}>
        <View style={styles.eventHeader}>
          <Text style={styles.eventEmoji}>{event.emoji}</Text>
          <View style={[styles.typeBadge, { backgroundColor: tc.bg }]}>
            <Text style={[styles.typeBadgeText, { color: tc.label }]}>{event.type}</Text>
          </View>
          {event.requiresBooking && (
            <View style={styles.bookingBadge}>
              <Text style={styles.bookingBadgeText}>Book Required</Text>
            </View>
          )}
        </View>
        <Text style={styles.eventTitle}>{event.title}</Text>
        <Text style={styles.eventLocation}>📍 {event.location}</Text>
        <Text style={styles.eventDuration}>⏱ {event.duration} min</Text>
        {expanded && (
          <Text style={styles.eventDesc}>{event.description}</Text>
        )}
        <Text style={styles.expandHint}>{expanded ? 'Show less ▲' : 'Learn more ▼'}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ScheduleScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? EVENTS
    : EVENTS.filter(e => e.type === activeFilter);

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
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Daily Schedule</Text>
          <Text style={styles.headerDate}>{DATE_LABEL}</Text>
        </View>
        <View style={{ width: 60 }} />
      </View>

      {/* Filter chips */}
      <View style={[styles.filterBar, { backgroundColor: HEADER_COLOR }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {FILTERS.map(f => {
            const active = activeFilter === f;
            const tc = TYPE_CONFIG[f];
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterChip,
                  active && (tc ? { backgroundColor: tc.bg, borderColor: tc.bg } : styles.filterChipActiveDefault),
                ]}
                onPress={() => setActiveFilter(f)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{f}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {Object.entries(TYPE_CONFIG).map(([type, cfg]) => (
          <View key={type} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: cfg.bg }]} />
            <Text style={styles.legendText}>{type}</Text>
          </View>
        ))}
      </View>

      {/* Events */}
      <FlatList
        data={filtered}
        keyExtractor={e => String(e.id)}
        renderItem={({ item }) => <EventCard event={item} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No {activeFilter.toLowerCase()} events today.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F0F8FC' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 12 : 8,
    paddingBottom: 12,
  },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: '500', width: 60 },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  headerDate: { color: 'rgba(255,255,255,0.65)', fontSize: 12, marginTop: 2 },
  filterBar: { paddingBottom: 12 },
  filterScroll: { paddingHorizontal: 16, gap: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  filterChipActiveDefault: { backgroundColor: '#FFF', borderColor: '#FFF' },
  filterText: { color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: '#FFF' },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#EAF4FB',
    borderBottomWidth: 1,
    borderBottomColor: '#D4E8F0',
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, color: '#5A7080', fontWeight: '500' },
  list: { padding: 16, paddingBottom: 40 },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 14,
    marginBottom: 10,
    overflow: 'hidden',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 5 },
      android: { elevation: 3 },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 5 },
    }),
  },
  timeCol: {
    width: 52,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 14,
    paddingLeft: 4,
    backgroundColor: '#F5F9FD',
  },
  timeText: { fontSize: 15, fontWeight: '800', color: '#1B2B3A' },
  ampmText: { fontSize: 10, color: '#5A7080', fontWeight: '500' },
  timelineCol: {
    width: 20,
    alignItems: 'center',
    paddingTop: 18,
  },
  dot: { width: 10, height: 10, borderRadius: 5, flexShrink: 0 },
  line: { width: 2, flex: 1, backgroundColor: '#E0EAF0', marginTop: 4 },
  eventContent: { flex: 1, padding: 12 },
  eventHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  eventEmoji: { fontSize: 16 },
  typeBadge: {
    paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 10,
  },
  typeBadgeText: { fontSize: 10, fontWeight: '700' },
  bookingBadge: {
    paddingHorizontal: 7, paddingVertical: 3,
    borderRadius: 10,
    backgroundColor: '#FFF3E0',
    borderWidth: 1,
    borderColor: '#F77F00',
  },
  bookingBadgeText: { fontSize: 10, fontWeight: '600', color: '#C96A00' },
  eventTitle: { fontSize: 15, fontWeight: '700', color: '#1B2B3A', marginBottom: 4 },
  eventLocation: { fontSize: 12, color: '#5A7080', marginBottom: 2 },
  eventDuration: { fontSize: 12, color: '#5A7080' },
  eventDesc: {
    fontSize: 13, color: '#3A4F60', lineHeight: 19,
    marginTop: 8, paddingTop: 8,
    borderTopWidth: 1, borderTopColor: '#EEF4F8',
  },
  expandHint: { fontSize: 11, color: '#A0B4C0', marginTop: 8 },
  empty: { alignItems: 'center', paddingTop: 60 },
  emptyText: { color: '#8A9BAC', fontSize: 15 },
});
