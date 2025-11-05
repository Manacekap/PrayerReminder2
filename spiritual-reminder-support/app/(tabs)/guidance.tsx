import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import GuidanceCard from '../../components/GuidanceCard';
import { GUIDANCE_EXAMPLES } from '../../constants/guidanceData';

export default function GuidanceScreen() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Spiritual Guidance</Text>
          <Text style={styles.subtitle}>Sacred texts and wisdom for your journey</Text>
        </View>

        <View style={styles.content}>
          {GUIDANCE_EXAMPLES.map(guidance => (
            <GuidanceCard
              key={guidance.id}
              topic={guidance.topic}
              faith={guidance.faith}
              verses={guidance.verses}
              explanation={guidance.explanation}
              prayer={guidance.prayer}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  scrollView: { flex: 1 },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e5e5e5' },
  title: { fontSize: 24, fontWeight: '700', color: '#1a1a1a' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  content: { padding: 20 },
});
