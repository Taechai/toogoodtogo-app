import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { STORES } from '../../constants/mockData';
import StoreCard from '../../components/StoreCard';

export default function BrowseScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'distance' | 'price' | 'rating'>('distance');

  const filtered = STORES.filter((store) => {
    const q = query.toLowerCase();
    return (
      store.name.toLowerCase().includes(q) ||
      store.category.toLowerCase().includes(q) ||
      store.neighborhood.toLowerCase().includes(q) ||
      store.city.toLowerCase().includes(q)
    );
  }).sort((a, b) => {
    if (sortBy === 'price') return a.bags[0].price - b.bags[0].price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return parseFloat(a.distance) - parseFloat(b.distance);
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.searchHeader}>
        <Text style={styles.title}>Explorer</Text>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.input}
            placeholder="Restaurant, boulangerie, ville..."
            placeholderTextColor={Colors.textLight}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Sort Buttons */}
        <View style={styles.sortRow}>
          <Text style={styles.sortLabel}>Trier par:</Text>
          {(['distance', 'price', 'rating'] as const).map((sort) => {
            const labels = { distance: 'Proximite', price: 'Prix', rating: 'Note' };
            return (
              <TouchableOpacity
                key={sort}
                style={[styles.sortChip, sortBy === sort && styles.sortChipActive]}
                onPress={() => setSortBy(sort)}
              >
                <Text style={[styles.sortChipText, sortBy === sort && styles.sortChipTextActive]}>
                  {labels[sort]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
        <Text style={styles.resultsCount}>{filtered.length} resultat{filtered.length !== 1 ? 's' : ''}</Text>

        {filtered.length > 0 ? (
          filtered.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onPress={() => router.push(`/store/${store.id}`)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>Aucun resultat</Text>
            <Text style={styles.emptyText}>
              Essayez un autre terme de recherche.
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
  searchHeader: {
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
    marginBottom: 12,
  },
  searchIcon: {
    fontSize: 16,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
  },
  clearIcon: {
    fontSize: 14,
    color: Colors.textLight,
    padding: 4,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  sortLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  sortChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sortChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  sortChipTextActive: {
    color: Colors.white,
  },
  list: {
    flex: 1,
  },
  resultsCount: {
    fontSize: 13,
    color: Colors.textSecondary,
    paddingHorizontal: 16,
    paddingVertical: 8,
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
  },
});
