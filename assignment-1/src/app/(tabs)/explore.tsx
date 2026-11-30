import { useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { collections, type Collection } from '@/data/collections';

export default function ExploreScreen() {
  const router = useRouter();

  const handleCollectionPress = (collection: Collection) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: collection.categoryId },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <Text style={styles.title}>Explore</Text>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic">
        {collections.map((collection) => (
          <Pressable
            key={collection.id}
            style={({ pressed }) => pressed && styles.pressed}
            onPress={() => handleCollectionPress(collection)}
            accessibilityRole="button"
            accessibilityLabel={`${collection.title}. ${collection.description}`}>
            <View style={styles.imageBox}>
              <Image source={{ uri: collection.image }} style={styles.image} resizeMode="cover" />
            </View>
            <Text style={styles.collectionTitle}>{collection.title}</Text>
            <Text style={styles.collectionText}>{collection.description}</Text>
          </Pressable>
        ))}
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
    paddingTop: 4,
    paddingBottom: 32,
    gap: 28,
  },
  pressed: {
    opacity: 0.6,
  },
  imageBox: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.fill,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  collectionTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 10,
  },
  collectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
  },
});
