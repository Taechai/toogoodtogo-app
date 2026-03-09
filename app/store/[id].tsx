import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { STORES } from '../../constants/mockData';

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

export default function StoreDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const store = STORES.find((s) => s.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!store) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Magasin introuvable</Text>
      </View>
    );
  }

  const bag = store.bags[0];
  const discount = Math.round(((bag.originalPrice - bag.price) / bag.originalPrice) * 100);
  const emoji = CATEGORY_EMOJIS[store.category] || '🏪';
  const bgColor = CATEGORY_COLORS[store.category] || '#F5F5F5';

  const handleReserve = () => {
    router.push(`/checkout/${bag.id}?quantity=${quantity}&storeId=${store.id}`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Store Hero */}
        <View style={[styles.hero, { backgroundColor: bgColor }]}>
          <Text style={styles.heroEmoji}>{emoji}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{discount}%</Text>
          </View>
        </View>

        {/* Store Info */}
        <View style={styles.storeInfo}>
          <Text style={styles.storeName}>{store.name}</Text>
          <View style={styles.row}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{store.category}</Text>
            </View>
            <View style={styles.ratingContainer}>
              <Text style={styles.star}>★</Text>
              <Text style={styles.rating}>{store.rating}</Text>
              <Text style={styles.reviewCount}>({store.reviewCount} avis)</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <Text style={styles.infoText}>{store.address}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📏</Text>
            <Text style={styles.infoText}>{store.distance} de vous</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📞</Text>
            <Text style={styles.infoText}>{store.phone}</Text>
          </View>

          <Text style={styles.description}>{store.description}</Text>
        </View>

        {/* Bag Card */}
        <View style={styles.bagSection}>
          <Text style={styles.bagSectionTitle}>Panier disponible</Text>
          <View style={styles.bagCard}>
            <View style={styles.bagHeader}>
              <View>
                <Text style={styles.bagName}>{bag.name}</Text>
                <Text style={styles.bagCategory}>{bag.category}</Text>
              </View>
              <View style={styles.bagBadge}>
                <Text style={styles.bagBadgeText}>{bag.quantity} restants</Text>
              </View>
            </View>

            <Text style={styles.bagDescription}>{bag.description}</Text>

            <View style={styles.bagDetails}>
              <View style={styles.bagDetail}>
                <Text style={styles.bagDetailIcon}>⏰</Text>
                <View>
                  <Text style={styles.bagDetailLabel}>Retrait</Text>
                  <Text style={styles.bagDetailValue}>{bag.pickupStart} - {bag.pickupEnd}</Text>
                </View>
              </View>
              <View style={styles.bagDetail}>
                <Text style={styles.bagDetailIcon}>🎁</Text>
                <View>
                  <Text style={styles.bagDetailLabel}>Contenu</Text>
                  <Text style={styles.bagDetailValue}>Surprise</Text>
                </View>
              </View>
            </View>

            {/* Price & Quantity */}
            <View style={styles.priceRow}>
              <View>
                <Text style={styles.priceLabel}>Prix par panier</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.price}>{bag.price} MAD</Text>
                  <Text style={styles.originalPrice}>{bag.originalPrice} MAD</Text>
                </View>
              </View>
              <View style={styles.quantityControl}>
                <TouchableOpacity
                  style={styles.quantityBtn}
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Text style={styles.quantityBtnText}>−</Text>
                </TouchableOpacity>
                <Text style={styles.quantityValue}>{quantity}</Text>
                <TouchableOpacity
                  style={styles.quantityBtn}
                  onPress={() => setQuantity(Math.min(bag.quantity, quantity + 1))}
                >
                  <Text style={styles.quantityBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* How it works */}
        <View style={styles.howItWorks}>
          <Text style={styles.howTitle}>Comment ca marche ?</Text>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>1</Text>
            <Text style={styles.stepText}>Reservez votre panier et payez en ligne</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>2</Text>
            <Text style={styles.stepText}>Presentez-vous au magasin pendant le creneau de retrait</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>3</Text>
            <Text style={styles.stepText}>Montrez votre code de confirmation et recuperez votre panier!</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Reserve Button */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total ({quantity} panier{quantity > 1 ? 's' : ''})</Text>
          <Text style={styles.totalPrice}>{bag.price * quantity} MAD</Text>
        </View>
        <TouchableOpacity style={styles.reserveBtn} onPress={handleReserve} activeOpacity={0.85}>
          <Text style={styles.reserveBtnText}>Reserver maintenant</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundText: {
    fontSize: 18,
    color: Colors.textSecondary,
  },
  hero: {
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  heroEmoji: {
    fontSize: 90,
  },
  discountBadge: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: Colors.secondary,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  discountText: {
    color: Colors.white,
    fontWeight: '800',
    fontSize: 16,
  },
  storeInfo: {
    backgroundColor: Colors.card,
    padding: 20,
    marginBottom: 8,
  },
  storeName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryBadge: {
    backgroundColor: Colors.tag,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  star: {
    color: '#FFC107',
    fontSize: 16,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  reviewCount: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  infoIcon: {
    fontSize: 16,
    width: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  bagSection: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  bagSectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  bagCard: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  bagHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  bagName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    maxWidth: '70%',
  },
  bagCategory: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bagBadge: {
    backgroundColor: Colors.tag,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bagBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
  },
  bagDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginBottom: 14,
  },
  bagDetails: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  bagDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bagDetailIcon: {
    fontSize: 20,
  },
  bagDetailLabel: {
    fontSize: 11,
    color: Colors.textLight,
  },
  bagDetailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.textLight,
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.primary,
  },
  originalPrice: {
    fontSize: 14,
    color: Colors.textLight,
    textDecorationLine: 'line-through',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.tag,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityBtnText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    lineHeight: 24,
  },
  quantityValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    minWidth: 24,
    textAlign: 'center',
  },
  howItWorks: {
    marginHorizontal: 16,
    marginTop: 4,
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
  },
  howTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 14,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    color: Colors.white,
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '700',
    fontSize: 13,
    overflow: 'hidden',
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    paddingTop: 3,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.card,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
  },
  reserveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  reserveBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
});
