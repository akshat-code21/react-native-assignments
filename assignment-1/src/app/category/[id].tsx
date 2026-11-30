import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} cannot be added yet. Cart is coming soon!`);
  };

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
              <ProductCard product={item} onAdd={handleAdd} />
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
              <Text style={styles.icon}>📦</Text>
              <Text style={styles.title}>Nothing here yet</Text>
              <Text style={styles.text}>
                {category.name} has no products right now. Please check back soon.
              </Text>
            </View>
          }
        />
      ) : (
        <View style={styles.message}>
          <Text style={styles.icon}>🧭</Text>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.text}>
            We could not find this category. Go back and choose one from Home.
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
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  count: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 2,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  gridItem: {
    width: '48%',
  },
  message: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  icon: {
    fontSize: 44,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },
});
