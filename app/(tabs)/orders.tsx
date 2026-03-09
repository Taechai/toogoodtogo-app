import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { ORDERS, Order } from '../../constants/mockData';

const CATEGORY_EMOJIS: Record<string, string> = {
  Boulangerie: '🥖',
  Restaurant: '🍽️',
  Patisserie: '🥐',
  Epicerie: '🛒',
  Cafe: '☕',
  Fastfood: '🍕',
};

function OrderCard({ order }: { order: Order }) {
  const emoji = CATEGORY_EMOJIS[order.storeCategory] || '🏪';

  const statusConfig = {
    active: { label: 'A recuperer', color: Colors.primary, bg: Colors.tag },
    completed: { label: 'Recupere', color: Colors.textSecondary, bg: Colors.border },
    cancelled: { label: 'Annule', color: Colors.danger, bg: '#FFEBEE' },
  }[order.status];

  return (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <View style={styles.orderEmoji}>
          <Text style={styles.orderEmojiText}>{emoji}</Text>
        </View>
        <View style={styles.orderInfo}>
          <Text style={styles.storeName}>{order.storeName}</Text>
          <Text style={styles.bagName}>{order.bagName}</Text>
          <Text style={styles.orderDate}>{order.date}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
          <Text style={[styles.statusText, { color: statusConfig.color }]}>
            {statusConfig.label}
          </Text>
        </View>
      </View>

      <View style={styles.orderDivider} />

      <View style={styles.orderFooter}>
        <View style={styles.orderDetail}>
          <Text style={styles.detailLabel}>Prix</Text>
          <Text style={styles.detailValue}>{order.price} MAD</Text>
        </View>
        <View style={styles.orderDetail}>
          <Text style={styles.detailLabel}>Retrait</Text>
          <Text style={styles.detailValue}>{order.pickupTime}</Text>
        </View>
        {order.status === 'active' && (
          <View style={styles.codeContainer}>
            <Text style={styles.codeLabel}>Code</Text>
            <Text style={styles.codeValue}>{order.code}</Text>
          </View>
        )}
      </View>

      {order.status === 'active' && (
        <View style={styles.activeHint}>
          <Text style={styles.activeHintText}>
            Presentez ce code lors du retrait de votre panier
          </Text>
        </View>
      )}
    </View>
  );
}

export default function OrdersScreen() {
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  const activeOrders = ORDERS.filter((o) => o.status === 'active');
  const historyOrders = ORDERS.filter((o) => o.status !== 'active');
  const displayed = activeTab === 'active' ? activeOrders : historyOrders;

  const totalSaved = historyOrders.reduce((acc, o) => acc + o.price, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes Commandes</Text>
      </View>

      {/* Impact Summary */}
      {historyOrders.length > 0 && (
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Votre impact total</Text>
          <View style={styles.summaryStats}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{historyOrders.length}</Text>
              <Text style={styles.summaryLabel}>Paniers sauves</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{totalSaved} MAD</Text>
              <Text style={styles.summaryLabel}>Economies</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{historyOrders.length * 1.5} kg</Text>
              <Text style={styles.summaryLabel}>CO2 evite</Text>
            </View>
          </View>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'active' && styles.tabActive]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.tabTextActive]}>
            En cours {activeOrders.length > 0 && `(${activeOrders.length})`}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.tabActive]}
          onPress={() => setActiveTab('history')}
        >
          <Text style={[styles.tabText, activeTab === 'history' && styles.tabTextActive]}>
            Historique
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
        {displayed.length > 0 ? (
          displayed.map((order) => <OrderCard key={order.id} order={order} />)
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🛍️</Text>
            <Text style={styles.emptyTitle}>
              {activeTab === 'active' ? 'Aucune commande en cours' : 'Aucun historique'}
            </Text>
            <Text style={styles.emptyText}>
              {activeTab === 'active'
                ? 'Reservez un panier depuis l\'accueil!'
                : 'Vos commandes passees apparaitront ici.'}
            </Text>
          </View>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.text,
  },
  summaryCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    padding: 16,
  },
  summaryTitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 10,
    textAlign: 'center',
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.white,
  },
  summaryLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: 16,
    backgroundColor: Colors.border,
    borderRadius: 10,
    padding: 3,
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tabTextActive: {
    color: Colors.text,
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  orderCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    gap: 12,
  },
  orderEmoji: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderEmojiText: {
    fontSize: 26,
  },
  orderInfo: {
    flex: 1,
  },
  storeName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  bagName: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  orderDate: {
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 4,
  },
  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  orderDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 14,
  },
  orderFooter: {
    flexDirection: 'row',
    padding: 14,
    gap: 16,
    alignItems: 'center',
  },
  orderDetail: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    color: Colors.textLight,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 2,
  },
  codeContainer: {
    backgroundColor: Colors.tag,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignItems: 'center',
  },
  codeLabel: {
    fontSize: 10,
    color: Colors.primary,
  },
  codeValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1,
  },
  activeHint: {
    backgroundColor: Colors.tag,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  activeHintText: {
    fontSize: 12,
    color: Colors.primary,
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
