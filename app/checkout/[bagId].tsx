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

export default function CheckoutScreen() {
  const { bagId, quantity: qParam, storeId } = useLocalSearchParams<{
    bagId: string;
    quantity: string;
    storeId: string;
  }>();
  const router = useRouter();
  const quantity = parseInt(qParam || '1');
  const store = STORES.find((s) => s.id === storeId);
  const bag = store?.bags.find((b) => b.id === bagId) || store?.bags[0];
  const [selectedPayment, setSelectedPayment] = useState<'cmi' | 'cash' | 'wallet'>('cash');
  const [isLoading, setIsLoading] = useState(false);

  if (!store || !bag) {
    return (
      <View style={styles.notFound}>
        <Text>Panier introuvable</Text>
      </View>
    );
  }

  const total = bag.price * quantity;

  const handleConfirm = () => {
    setIsLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        'Reservation confirmee! 🎉',
        `Votre panier chez ${store.name} est reserve.\n\nCode de retrait: BAR-${Math.floor(Math.random() * 9000) + 1000}\n\nRetrait: ${bag.pickupStart} - ${bag.pickupEnd}`,
        [
          {
            text: 'Voir mes commandes',
            onPress: () => router.replace('/(tabs)/orders'),
          },
        ]
      );
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recapitulatif</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{store.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryKey}>{bag.name}</Text>
              <Text style={styles.summaryValue}>x{quantity}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryKey}>Prix unitaire</Text>
              <Text style={styles.summaryValue}>{bag.price} MAD</Text>
            </View>
            <View style={[styles.summaryRow, styles.summaryDivider]}>
              <Text style={styles.summaryKey}>Economie</Text>
              <Text style={styles.savingsValue}>-{(bag.originalPrice - bag.price) * quantity} MAD</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{total} MAD</Text>
            </View>
          </View>
        </View>

        {/* Pickup Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Retrait</Text>
          <View style={styles.pickupCard}>
            <View style={styles.pickupRow}>
              <Text style={styles.pickupIcon}>📍</Text>
              <View>
                <Text style={styles.pickupLabel}>Adresse</Text>
                <Text style={styles.pickupValue}>{store.address}</Text>
              </View>
            </View>
            <View style={styles.pickupRow}>
              <Text style={styles.pickupIcon}>⏰</Text>
              <View>
                <Text style={styles.pickupLabel}>Creneau de retrait</Text>
                <Text style={styles.pickupValue}>{bag.pickupStart} - {bag.pickupEnd}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mode de paiement</Text>
          <View style={styles.paymentOptions}>
            {[
              { id: 'cash', label: 'Cash au retrait', icon: '💵', desc: 'Payez en especes lors du retrait' },
              { id: 'cmi', label: 'Carte bancaire', icon: '💳', desc: 'CMI, Visa, Mastercard' },
              { id: 'wallet', label: 'Portefeuille Baraka', icon: '👜', desc: 'Solde: 0 MAD' },
            ].map((payment) => (
              <TouchableOpacity
                key={payment.id}
                style={[
                  styles.paymentOption,
                  selectedPayment === payment.id && styles.paymentOptionSelected,
                ]}
                onPress={() => setSelectedPayment(payment.id as any)}
              >
                <Text style={styles.paymentIcon}>{payment.icon}</Text>
                <View style={styles.paymentInfo}>
                  <Text style={styles.paymentLabel}>{payment.label}</Text>
                  <Text style={styles.paymentDesc}>{payment.desc}</Text>
                </View>
                <View style={[styles.radio, selectedPayment === payment.id && styles.radioSelected]}>
                  {selectedPayment === payment.id && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Confirm Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.confirmBtn, isLoading && styles.confirmBtnLoading]}
          onPress={handleConfirm}
          disabled={isLoading}
          activeOpacity={0.85}
        >
          <Text style={styles.confirmBtnText}>
            {isLoading ? 'Traitement en cours...' : `Confirmer • ${total} MAD`}
          </Text>
        </TouchableOpacity>
        <Text style={styles.disclaimer}>
          En confirmant, vous acceptez nos conditions d'utilisation.
        </Text>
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
  scroll: {
    flex: 1,
  },
  section: {
    padding: 16,
    paddingBottom: 0,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
  },
  summaryCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryDivider: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    marginTop: 2,
  },
  summaryLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  summaryKey: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  savingsValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  pickupCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    gap: 14,
  },
  pickupRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  pickupIcon: {
    fontSize: 20,
  },
  pickupLabel: {
    fontSize: 11,
    color: Colors.textLight,
  },
  pickupValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 2,
    maxWidth: 260,
  },
  paymentOptions: {
    gap: 10,
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    gap: 12,
  },
  paymentOptionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.tag,
  },
  paymentIcon: {
    fontSize: 24,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  paymentDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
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
  },
  confirmBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 8,
  },
  confirmBtnLoading: {
    opacity: 0.7,
  },
  confirmBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  disclaimer: {
    fontSize: 11,
    color: Colors.textLight,
    textAlign: 'center',
  },
});
