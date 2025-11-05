import React, { useState } from 'react';
import { View, Text, ScrollView, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { usePrayers } from '../../context/PrayerContext';
import FaithCard from '../../components/FaithCard';
import CreatePrayerModal from '../../components/CreatePrayerModal';
import DailyVerse from '../../components/DailyVerse';
import { FAITH_TRADITIONS } from '../../constants/faithData';

export default function HomeScreen() {
  const { addPrayer } = usePrayers();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedFaith, setSelectedFaith] = useState('');

  const handleFaithSelect = (faithId: string) => {
    setSelectedFaith(faithId);
    setModalVisible(true);
  };

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://d64gsuwffb70l.cloudfront.net/690b10b0a8e008747ffb2180_1762332898403_26650223.webp' }}
        style={styles.hero}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Your Multi-Faith</Text>
          <Text style={styles.heroTitle}>Spiritual Companion</Text>
          <Text style={styles.heroSubtitle}>Prayer reminders, sacred texts, and guidance for all beliefs</Text>
        </View>
      </ImageBackground>

      <DailyVerse />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Create Prayer Request</Text>
        <Text style={styles.sectionSubtitle}>Select your faith tradition to begin</Text>
        <View style={styles.faithGrid}>
          {FAITH_TRADITIONS.map(faith => (
            <FaithCard
              key={faith.id}
              name={faith.name}
              image={faith.image}
              color={faith.color}
              onPress={() => handleFaithSelect(faith.id)}
            />
          ))}
        </View>
      </View>

      <CreatePrayerModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSubmit={addPrayer}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  hero: { height: 280, justifyContent: 'center' },
  heroOverlay: { backgroundColor: 'rgba(25, 25, 112, 0.7)', flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  heroTitle: { fontSize: 32, fontWeight: '700', color: '#fff', textAlign: 'center' },
  heroSubtitle: { fontSize: 16, color: '#e0e0e0', textAlign: 'center', marginTop: 12 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 22, fontWeight: '700', color: '#1a1a1a', marginBottom: 4 },
  sectionSubtitle: { fontSize: 14, color: '#666', marginBottom: 16 },
  faithGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
