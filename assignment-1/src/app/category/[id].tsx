import { Stack, useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.message}>
          <Image source={require('@/assets/icons/box.png')} style={styles.icon} />
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.text}>Products coming next</Text>
        </View>
      ) : (
        <View style={styles.message}>
          <Image source={require('@/assets/icons/compass.png')} style={styles.icon} />
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>
            This link does not match any category. Go back to Home to pick another one.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  icon: {
    width: 40,
    height: 40,
    tintColor: Colors.textMuted,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
});
