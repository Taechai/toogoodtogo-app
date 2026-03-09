import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

const mockOrders = [
  { id: 'c1', customer: 'Client #4821', bag: 'Panier Pain & Viennoiseries', time: '19:30', status: 'pending' },
  { id: 'c2', customer: 'Client #3392', bag: 'Panier Pain & Viennoiseries', time: '20:00', status: 'confirmed' },
  { id: 'c3', customer: 'Client #5519', bag: 'Panier Pain & Viennoiseries', time: '20:15', status: 'picked_up' },
];

export default function BusinessDashboardScreen() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'add'>('overview');
  const [bagName, setBagName] = useState('');
  const [bagPrice, setBagPrice] = useState('');
  const [bagQuantity, setBagQuantity] = useState('');
  const [pickupStart, setPickupStart] = useState('');
  const [pickupEnd, setPickupEnd] = useState('');

  const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
    pending: { label: 'En attente', color: Colors.warning, bg: '#FFF3E0' },
    confirmed: { label: 'Confirme', color: Colors.primary, bg: Colors.tag },
    picked_up: { label: 'Retire', color: Colors.textSecondary, bg: Colors.border },
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      {/* Store Header */}
      <View style={styles.storeHeader}>
        <View style={styles.storeAvatar}>
          <Text style={styles.storeAvatarText}>🥖</Text>
        </View>
        <View>
          <Text style={styles.storeName}>Boulangerie Al Baraka</Text>
          <View style={styles.activeIndicator}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>Actif aujourd'hui</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {[
          { id: 'overview', label: 'Vue d\'ensemble' },
          { id: 'orders', label: 'Commandes' },
          { id: 'add', label: '+ Ajouter' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id as any)}
          >
            <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statEmoji}>📦</Text>
                <Text style={styles.statValue}>5</Text>
                <Text style={styles.statLabel}>Paniers en stock</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statEmoji}>✅</Text>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Vendus aujourd'hui</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statEmoji}>💰</Text>
                <Text style={styles.statValue}>60 MAD</Text>
                <Text style={styles.statLabel}>Revenus du jour</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statEmoji}>⭐</Text>
                <Text style={styles.statValue}>4.8</Text>
                <Text style={styles.statLabel}>Note moyenne</Text>
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Cette semaine</Text>
              <View style={styles.weekCard}>
                {[
                  { day: 'Lun', sold: 4, revenue: 80 },
                  { day: 'Mar', sold: 3, revenue: 60 },
                  { day: 'Mer', sold: 5, revenue: 100 },
                  { day: 'Jeu', sold: 2, revenue: 40 },
                  { day: 'Ven', sold: 6, revenue: 120 },
                  { day: 'Sam', sold: 5, revenue: 100 },
                  { day: 'Dim', sold: 3, revenue: 60 },
                ].map((d) => (
                  <View key={d.day} style={styles.dayColumn}>
                    <View style={[styles.dayBar, { height: d.sold * 10 }]} />
                    <Text style={styles.dayLabel}>{d.day}</Text>
                    <Text style={styles.dayValue}>{d.sold}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Impact environnemental</Text>
              <View style={styles.impactCard}>
                <View style={styles.impactItem}>
                  <Text style={styles.impactValue}>28</Text>
                  <Text style={styles.impactLabel}>Paniers sauves ce mois</Text>
                </View>
                <View style={styles.impactItem}>
                  <Text style={styles.impactValue}>42 kg</Text>
                  <Text style={styles.impactLabel}>Nourriture sauvee</Text>
                </View>
              </View>
            </View>
          </>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Commandes du jour</Text>
            {mockOrders.map((order) => {
              const status = statusConfig[order.status];
              return (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderInfo}>
                    <Text style={styles.orderCustomer}>{order.customer}</Text>
                    <Text style={styles.orderBag}>{order.bag}</Text>
                    <Text style={styles.orderTime}>⏰ {order.time}</Text>
                  </View>
                  <View style={[styles.orderStatus, { backgroundColor: status.bg }]}>
                    <Text style={[styles.orderStatusText, { color: status.color }]}>
                      {status.label}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Add Bag Tab */}
        {activeTab === 'add' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nouveau panier</Text>
            <View style={styles.form}>
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Nom du panier</Text>
                <TextInput
                  style={styles.input}
                  placeholder="ex: Panier Pain & Viennoiseries"
                  placeholderTextColor={Colors.textLight}
                  value={bagName}
                  onChangeText={setBagName}
                />
              </View>
              <View style={styles.formRow}>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Prix (MAD)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="20"
                    placeholderTextColor={Colors.textLight}
                    keyboardType="numeric"
                    value={bagPrice}
                    onChangeText={setBagPrice}
                  />
                </View>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Quantite</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="5"
                    placeholderTextColor={Colors.textLight}
                    keyboardType="numeric"
                    value={bagQuantity}
                    onChangeText={setBagQuantity}
                  />
                </View>
              </View>
              <View style={styles.formRow}>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Debut retrait</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="19:00"
                    placeholderTextColor={Colors.textLight}
                    value={pickupStart}
                    onChangeText={setPickupStart}
                  />
                </View>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Fin retrait</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="20:30"
                    placeholderTextColor={Colors.textLight}
                    value={pickupEnd}
                    onChangeText={setPickupEnd}
                  />
                </View>
              </View>
              <TouchableOpacity style={styles.submitBtn}>
                <Text style={styles.submitBtnText}>Publier le panier</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  storeAvatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#FFF8E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeAvatarText: {
    fontSize: 28,
  },
  storeName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  activeText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.white,
  },
  content: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 2,
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  weekCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  dayColumn: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  dayBar: {
    width: 20,
    backgroundColor: Colors.primaryLight,
    borderRadius: 6,
  },
  dayLabel: {
    fontSize: 10,
    color: Colors.textLight,
  },
  dayValue: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  impactCard: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  impactItem: {
    alignItems: 'center',
  },
  impactValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
  },
  impactLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 4,
    maxWidth: 100,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  orderInfo: {
    flex: 1,
  },
  orderCustomer: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
  },
  orderBag: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  orderTime: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 4,
  },
  orderStatus: {
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  orderStatusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  form: {
    gap: 14,
  },
  formGroup: {
    gap: 6,
  },
  formRow: {
    flexDirection: 'row',
    gap: 12,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  input: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
});
