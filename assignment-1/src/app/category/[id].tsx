import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { showCartAlert } from '@/utils/showCartAlert';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.content}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <ProductCard product={item} onAdd={showCartAlert} />
            </View>
          )}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.heading}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.message}>
              <Image source={require('@/assets/icons/box.png')} style={styles.icon} />
              <Text style={styles.title}>No products yet</Text>
              <Text style={styles.text}>
                {category.name} products will be listed here when they arrive.
              </Text>
            </View>
          }
        />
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
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: Colors.text,
  },
  count: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridItem: {
    width: '48%',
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
