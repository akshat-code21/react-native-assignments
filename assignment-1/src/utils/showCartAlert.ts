import { Alert } from 'react-native';

import type { Product } from '@/data/products';

// ADD is only a placeholder in this project, so it shows a message.
export function showCartAlert(product: Product) {
  Alert.alert('Cart coming soon', `You'll be able to add ${product.name} when the cart opens.`);
}
