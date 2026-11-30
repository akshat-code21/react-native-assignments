import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  // Becomes true if the image URL cannot be loaded.
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View>
      <View style={styles.imageBox}>
        {imageFailed ? (
          <Image
            source={require('@/assets/icons/box.png')}
            style={styles.fallback}
            accessibilityLabel={`${product.name}, image unavailable`}
          />
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
            accessibilityLabel={product.name}
            onError={() => setImageFailed(true)}
          />
        )}

        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          onPress={() => onAdd(product)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>

      <Text style={styles.price}>₹{product.price.toLocaleString('en-IN')}</Text>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  imageBox: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: Colors.fill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallback: {
    width: 32,
    height: 32,
    tintColor: Colors.textMuted,
  },
  addButton: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    height: 34,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.accent,
    backgroundColor: Colors.background,
  },
  addButtonPressed: {
    backgroundColor: Colors.fill,
  },
  addText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.accent,
  },
  price: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },
  name: {
    fontSize: 14,
    lineHeight: 19,
    color: Colors.text,
    marginTop: 2,
  },
  quantity: {
    fontSize: 13,
    lineHeight: 18,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
