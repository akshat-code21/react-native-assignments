import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>A quick guide to CampusStore</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic">
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📚 Exam week</Text>
          <Text style={styles.cardText}>
            Stock up on notebooks, pens and a calculator before the library gets busy.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🛏️ Moving into the hostel</Text>
          <Text style={styles.cardText}>
            Room essentials such as a pillow, a laundry basket and a wall clock make a new room feel
            like home.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💧 Between lectures</Text>
          <Text style={styles.cardText}>
            Carry a reusable bottle and a small snack for the long days.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.textOnPrimary,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textOnPrimaryMuted,
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
    gap: 14,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  cardText: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textMuted,
    marginTop: 6,
  },
});
