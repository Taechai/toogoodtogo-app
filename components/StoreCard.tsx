import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../constants/Colors';
import { Store } from '../constants/mockData';

const CATEGORY_EMOJIS: Record<string, string> = {
  Boulangerie: '🥖',
  Restaurant: '🍽️',
  Patisserie: '🥐',
  Epicerie: '🛒',
  Cafe: '☕',
  Fastfood: '🍕',
};

const CATEGORY_COLORS: Record<string, string> = {
  Boulangerie: '#FFF8E1',
  Restaurant: '#E8F5E9',
  Patisserie: '#FCE4EC',
  Epicerie: '#E3F2FD',
  Cafe: '#FBE9E7',
  Fastfood: '#F3E5F5',
};

interface Props {
  store: Store;
  onPress: () => void;
}

export default function StoreCard({ store, onPress }: Props) {
  const bag = store.bags[0];
  const discount = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);
  const bgColor = CATEGORY_COLORS[store.category] || '#F5F5F5';
  const emoji = CATEGORY_EMOJIS[store.category] || '🏪';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={[styles.imageContainer, { backgroundColor: bgColor }]}>
        <Text style={styles.emoji}>{emoji}</Text>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>-{discount}%</Text>
        </View>
        {bag.quantity <= 3 && (
          <View style={styles.urgentBadge}>
            <Text style={styles.urgentText}>Plus que {bag.quantity}!</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.storeName} numberOfLines={1}>{store.name}</Text>
        <Text style={styles.category}>{store.category} • {store.neighborhood}</Text>

        <View style={styles.row}>
          <Text style={styles.distance}>📍 {store.distance}</Text>
          <View style={styles.ratingContainer}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{store.rating}</Text>
            <Text style={styles.reviewCount}>({store.reviewCount})</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{bag.price} MAD</Text>
            <Text style={styles.originalPrice}>{bag.originalPrice} MAD</Text>
          </View>
          <View style={styles.pickupContainer}>
            <Text style={styles.pickupLabel}>Retrait</Text>
            <Text style={styles.pickupTime}>{bag.pickupStart} - {bag.pickupEnd}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  emoji: {
    fontSize: 72,
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: Colors.secondary,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  discountText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 13,
  },
  urgentBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.accent,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  urgentText: {
    color: Colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  content: {
    padding: 14,
  },
  storeName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  category: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  distance: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  star: {
    color: '#FFC107',
    fontSize: 14,
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
  },
  reviewCount: {
    fontSize: 12,
    color: Colors.textLight,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  originalPrice: {
    fontSize: 13,
    color: Colors.textLight,
    textDecorationLine: 'line-through',
  },
  pickupContainer: {
    alignItems: 'flex-end',
  },
  pickupLabel: {
    fontSize: 11,
    color: Colors.textLight,
  },
  pickupTime: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
});
