import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { Colors } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';
import { products } from '@/data/products';
import { showCartAlert } from '@/utils/showCartAlert';

const budgetProducts = products.filter((product) => product.price < 100);

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <Image source={require('@/assets/icons/logo.png')} style={styles.logo} />
          <View style={styles.brandText}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Image source={require('@/assets/icons/pin.png')} style={styles.locationIcon} />
          <Text style={styles.locationText}>Main Campus, Hostel Block B</Text>
        </View>

        <View style={styles.searchBox}>
          <Image source={require('@/assets/icons/search.png')} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search campus essentials"
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={clearSearch}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Image source={require('@/assets/icons/close.png')} style={styles.clearIcon} />
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
        )}
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled">
        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>Supplies for class, the library and your room.</Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryItem}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        </View>

        {/* Products under ₹100 */}
        <Text style={[styles.sectionTitle, styles.railTitle]}>Under ₹100</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.rail}>
          {budgetProducts.map((product) => (
            <View key={product.id} style={styles.railItem}>
              <ProductCard product={product} onAdd={showCartAlert} />
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // Header
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.line,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    marginRight: 12,
  },
  brandText: {
    flex: 1,
  },
  appName: {
    fontSize: 22,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: Colors.text,
  },
  tagline: {
    fontSize: 14,
    lineHeight: 19,
    color: Colors.textMuted,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  locationIcon: {
    width: 18,
    height: 18,
    tintColor: Colors.text,
    marginRight: 6,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },

  // Search
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingLeft: 14,
    marginTop: 12,
    borderRadius: 12,
    backgroundColor: Colors.fill,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: Colors.text,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 0,
  },
  clearButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearIcon: {
    width: 20,
    height: 20,
    tintColor: Colors.textMuted,
  },
  searchPreview: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 10,
  },

  // Sections
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 32,
  },
  section: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: Colors.text,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: 2,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
    marginTop: 16,
  },
  categoryItem: {
    width: '48%',
  },

  // Horizontal products
  railTitle: {
    paddingHorizontal: 16,
    marginTop: 32,
  },
  rail: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  railItem: {
    width: 148,
  },
});
