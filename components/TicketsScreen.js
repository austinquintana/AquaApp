import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  SafeAreaView, StatusBar, Platform, Alert, Dimensions,
} from 'react-native';

const HEADER_COLOR = '#003049';
const ACCENT = '#F77F00';
const { width: SCREEN_W } = Dimensions.get('window');
const CELL_SIZE = Math.floor((SCREEN_W - 32 - 24) / 7); // 32 = side padding, 24 = inner padding

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];

const TICKET_TYPES = [
  { id: 'adult',    label: 'Adult',     sublabel: 'Ages 13+',              price: 29.95 },
  { id: 'child',    label: 'Child',     sublabel: 'Ages 3 – 12',           price: 19.95 },
  { id: 'senior',   label: 'Senior',    sublabel: 'Ages 65+',              price: 24.95 },
  { id: 'toddler',  label: 'Toddler',  sublabel: 'Ages 0 – 2',            price: 0     },
  { id: 'military', label: 'Military / First Responder', sublabel: 'Valid ID required', price: 19.95 },
];

function Calendar({ selectedDate, onSelectDate }) {
  const today = new Date();
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear]   = useState(today.getFullYear());

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay    = new Date(year, month, 1).getDay();
  const totalCells  = Math.ceil((startDay + daysInMonth) / 7) * 7;

  const cells = [
    ...Array(startDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ...Array(totalCells - startDay - daysInMonth).fill(null),
  ];

  const isPast = (day) => {
    if (!day) return false;
    return new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };
  const isToday = (day) =>
    day && year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
  const isSelected = (day) =>
    day && selectedDate && selectedDate.year === year && selectedDate.month === month && selectedDate.day === day;

  const prevMonth = () => { if (month === 0) { setYear(y => y-1); setMonth(11); } else setMonth(m => m-1); };
  const nextMonth = () => { if (month === 11) { setYear(y => y+1); setMonth(0); } else setMonth(m => m+1); };

  const canGoPrev = !(year === today.getFullYear() && month === today.getMonth());

  return (
    <View style={cal.wrap}>
      {/* Month nav */}
      <View style={cal.header}>
        <TouchableOpacity onPress={prevMonth} disabled={!canGoPrev} style={cal.arrow}>
          <Text style={[cal.arrowText, !canGoPrev && { opacity: 0.25 }]}>‹</Text>
        </TouchableOpacity>
        <Text style={cal.monthLabel}>{MONTHS[month]} {year}</Text>
        <TouchableOpacity onPress={nextMonth} style={cal.arrow}>
          <Text style={cal.arrowText}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Day headers */}
      <View style={cal.dayRow}>
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <View key={i} style={[cal.cell]}>
            <Text style={cal.dayHeader}>{d}</Text>
          </View>
        ))}
      </View>

      {/* Date grid */}
      <View style={cal.grid}>
        {cells.map((day, i) => {
          const past     = isPast(day);
          const today_   = isToday(day);
          const selected = isSelected(day);
          return (
            <TouchableOpacity
              key={i}
              style={[
                cal.cell,
                today_   && cal.todayCell,
                selected && cal.selectedCell,
              ]}
              onPress={() => day && !past && onSelectDate({ year, month, day })}
              disabled={!day || past}
              activeOpacity={0.7}
            >
              {day ? (
                <Text style={[
                  cal.cellText,
                  past     && cal.pastText,
                  today_   && cal.todayText,
                  selected && cal.selectedText,
                ]}>
                  {day}
                </Text>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function QuantityRow({ ticket, qty, onChange }) {
  const isFree = ticket.price === 0;
  return (
    <View style={styles.ticketRow}>
      <View style={styles.ticketInfo}>
        <Text style={styles.ticketLabel}>{ticket.label}</Text>
        <Text style={styles.ticketSub}>{ticket.sublabel}</Text>
      </View>
      <Text style={styles.ticketPrice}>
        {isFree ? 'FREE' : `$${ticket.price.toFixed(2)}`}
      </Text>
      <View style={styles.qtyControl}>
        <TouchableOpacity
          style={[styles.qtyBtn, qty === 0 && styles.qtyBtnDisabled]}
          onPress={() => onChange(Math.max(0, qty - 1))}
          disabled={qty === 0}
        >
          <Text style={styles.qtyBtnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qtyNum}>{qty}</Text>
        <TouchableOpacity style={styles.qtyBtn} onPress={() => onChange(qty + 1)}>
          <Text style={styles.qtyBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function TicketsScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(null);
  const [quantities, setQuantities] = useState(
    Object.fromEntries(TICKET_TYPES.map(t => [t.id, 0]))
  );

  const setQty = (id, val) => setQuantities(q => ({ ...q, [id]: val }));

  const total = TICKET_TYPES.reduce((sum, t) => sum + t.price * (quantities[t.id] || 0), 0);
  const totalTickets = Object.values(quantities).reduce((a, b) => a + b, 0);

  const dateLabel = selectedDate
    ? `${MONTHS[selectedDate.month]} ${selectedDate.day}, ${selectedDate.year}`
    : null;

  const handlePurchase = () => {
    if (!selectedDate) { Alert.alert('Select a Date', 'Please choose a visit date.'); return; }
    if (totalTickets === 0) { Alert.alert('Add Tickets', 'Please add at least one ticket.'); return; }
    Alert.alert(
      '🎫 Tickets Reserved!',
      `${totalTickets} ticket${totalTickets > 1 ? 's' : ''} for ${dateLabel}\nTotal: $${total.toFixed(2)}\n\nA confirmation will be sent to your email.`,
      [{ text: 'Done', style: 'default' }]
    );
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={HEADER_COLOR} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <Text style={styles.backText}>‹  Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Tickets</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Calendar */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SELECT YOUR VISIT DATE</Text>
          <View style={styles.card}>
            <Calendar selectedDate={selectedDate} onSelectDate={setSelectedDate} />
            {dateLabel && (
              <View style={styles.selectedBanner}>
                <Text style={styles.selectedBannerText}>📅  {dateLabel}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Tickets */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TICKET TYPES</Text>
          <View style={styles.card}>
            {TICKET_TYPES.map((t, i) => (
              <View key={t.id}>
                {i > 0 && <View style={styles.rowDivider} />}
                <QuantityRow
                  ticket={t}
                  qty={quantities[t.id]}
                  onChange={v => setQty(t.id, v)}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Order summary */}
        {totalTickets > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ORDER SUMMARY</Text>
            <View style={styles.card}>
              {TICKET_TYPES.filter(t => quantities[t.id] > 0).map(t => (
                <View key={t.id} style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>{t.label} × {quantities[t.id]}</Text>
                  <Text style={styles.summaryPrice}>
                    {t.price === 0 ? 'FREE' : `$${(t.price * quantities[t.id]).toFixed(2)}`}
                  </Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalPrice}>${total.toFixed(2)}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Purchase button */}
        <TouchableOpacity style={styles.purchaseBtn} activeOpacity={0.85} onPress={handlePurchase}>
          <Text style={styles.purchaseBtnText}>
            {totalTickets > 0
              ? `Purchase ${totalTickets} Ticket${totalTickets > 1 ? 's' : ''} — $${total.toFixed(2)}`
              : 'Select Tickets to Continue'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          All tickets include general admission. Annual passes and memberships are available at the front desk.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const cal = StyleSheet.create({
  wrap: { padding: 4 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  arrow: { padding: 8 },
  arrowText: { fontSize: 24, color: HEADER_COLOR, fontWeight: '500' },
  monthLabel: { fontSize: 16, fontWeight: '700', color: '#1B2B3A' },
  dayRow: { flexDirection: 'row', marginBottom: 4 },
  dayHeader: { fontSize: 11, fontWeight: '600', color: '#8A9BAC', textAlign: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: CELL_SIZE / 2,
  },
  cellText: { fontSize: 14, color: '#1B2B3A', fontWeight: '500' },
  pastText: { color: '#C5D5E0' },
  todayCell: { borderWidth: 2, borderColor: HEADER_COLOR },
  todayText: { color: HEADER_COLOR, fontWeight: '700' },
  selectedCell: { backgroundColor: ACCENT },
  selectedText: { color: '#FFF', fontWeight: '700' },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F0F8FC' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: HEADER_COLOR,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 12 : 8,
    paddingBottom: 14,
  },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 15, fontWeight: '500' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: '800' },
  scroll: { padding: 16, paddingBottom: 40 },
  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 11, fontWeight: '700', color: '#5A7080',
    letterSpacing: 1.2, marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
      android: { elevation: 3 },
      default: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
    }),
  },
  selectedBanner: {
    marginTop: 12,
    backgroundColor: ACCENT + '18',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderLeftWidth: 3,
    borderLeftColor: ACCENT,
  },
  selectedBannerText: { color: '#6B3D00', fontSize: 14, fontWeight: '600' },
  ticketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  ticketInfo: { flex: 1 },
  ticketLabel: { fontSize: 15, fontWeight: '600', color: '#1B2B3A' },
  ticketSub: { fontSize: 12, color: '#5A7080', marginTop: 1 },
  ticketPrice: { fontSize: 15, fontWeight: '700', color: HEADER_COLOR, marginRight: 14, minWidth: 52, textAlign: 'right' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  qtyBtn: {
    width: 30, height: 30, borderRadius: 15,
    backgroundColor: HEADER_COLOR,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnDisabled: { backgroundColor: '#C5D5E0' },
  qtyBtnText: { color: '#FFF', fontSize: 18, fontWeight: '400', lineHeight: 22 },
  qtyNum: { fontSize: 16, fontWeight: '700', color: '#1B2B3A', minWidth: 20, textAlign: 'center' },
  rowDivider: { height: 1, backgroundColor: '#EEF4F8' },
  summaryRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 6,
  },
  summaryLabel: { fontSize: 14, color: '#5A7080' },
  summaryPrice: { fontSize: 14, fontWeight: '600', color: '#1B2B3A' },
  totalRow: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingTop: 12, marginTop: 8,
    borderTopWidth: 1.5, borderTopColor: '#EEF4F8',
  },
  totalLabel: { fontSize: 16, fontWeight: '700', color: '#1B2B3A' },
  totalPrice: { fontSize: 18, fontWeight: '800', color: HEADER_COLOR },
  purchaseBtn: {
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  purchaseBtnText: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  disclaimer: {
    textAlign: 'center', fontSize: 11, color: '#8A9BAC', lineHeight: 16,
  },
});
