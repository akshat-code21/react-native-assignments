import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Text style={styles.title}>Explore</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic">
        <View style={styles.row}>
          <Text style={styles.rowTitle}>Exam week</Text>
          <Text style={styles.rowText}>Notebooks, pens and pencils</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowTitle}>Your study desk</Text>
          <Text style={styles.rowText}>Headphones, a lamp and a calculator</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowTitle}>Moving in</Text>
          <Text style={styles.rowText}>The basics for a new hostel room</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.rowTitle}>Between lectures</Text>
          <Text style={styles.rowText}>A bottle for class, a mug for coffee</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
    letterSpacing: -0.6,
    color: Colors.text,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  row: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.line,
  },
  rowTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: Colors.text,
  },
  rowText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
