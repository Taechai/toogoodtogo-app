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
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { STORES, CATEGORIES, CITIES } from '../../constants/mockData';
import StoreCard from '../../components/StoreCard';
import CategoryFilter from '../../components/CategoryFilter';

export default function HomeScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('Casablanca');
  const [showCityPicker, setShowCityPicker] = useState(false);

  const filteredStores = STORES.filter((store) => {
    const matchCity = store.city === selectedCity;
    const matchCat = selectedCategory === 'all' || store.category === selectedCategory;
    return matchCity && matchCat;
  });

  const totalSaved = filteredStores.reduce((acc, store) => {
    const bag = store.bags[0];
    return acc + (bag.originalPrice - bag.price);
  }, 0);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>Baraka Food 🌿</Text>
            <Text style={styles.tagline}>Sauvez la nourriture, economisez de l'argent</Text>
          </View>
          <TouchableOpacity
            style={styles.cityButton}
            onPress={() => setShowCityPicker(!showCityPicker)}
          >
            <Text style={styles.cityButtonText}>📍 {selectedCity}</Text>
            <Text style={styles.chevron}>{showCityPicker ? '▲' : '▼'}</Text>
          </TouchableOpacity>
        </View>

        {/* City Picker */}
        {showCityPicker && (
          <View style={styles.cityPicker}>
            {CITIES.map((city) => (
              <TouchableOpacity
                key={city}
                style={[styles.cityItem, selectedCity === city && styles.cityItemSelected]}
                onPress={() => {
                  setSelectedCity(city);
                  setShowCityPicker(false);
                }}
              >
                <Text style={[styles.cityItemText, selectedCity === city && styles.cityItemTextSelected]}>
                  {city}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Stats Banner */}
        <View style={styles.statsBanner}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{filteredStores.length}</Text>
            <Text style={styles.statLabel}>Paniers disponibles</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalSaved} MAD</Text>
            <Text style={styles.statLabel}>Economies potentielles</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{filteredStores.length * 2} kg</Text>
            <Text style={styles.statLabel}>CO2 evite</Text>
          </View>
        </View>

        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => router.push('/browse')}
          activeOpacity={0.8}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Rechercher un restaurant, boulangerie...</Text>
        </TouchableOpacity>

        {/* Categories */}
        <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'all' ? 'Disponible maintenant' : CATEGORIES.find(c => c.id === selectedCategory)?.label}
          </Text>
          <Text style={styles.sectionCount}>{filteredStores.length} paniers</Text>
        </View>

        {/* Store List */}
        {filteredStores.length > 0 ? (
          filteredStores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onPress={() => router.push(`/store/${store.id}`)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>😔</Text>
            <Text style={styles.emptyTitle}>Aucun panier disponible</Text>
            <Text style={styles.emptyText}>
              Pas de paniers dans cette categorie a {selectedCity} pour le moment.
            </Text>
          </View>
        )}

        {/* Impact Section */}
        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Notre impact au Maroc 🇲🇦</Text>
          <View style={styles.impactStats}>
            <View style={styles.impactItem}>
              <Text style={styles.impactValue}>1,240</Text>
              <Text style={styles.impactLabel}>Paniers sauves</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactValue}>2.4 t</Text>
              <Text style={styles.impactLabel}>Nourriture sauvee</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactValue}>89</Text>
              <Text style={styles.impactLabel}>Partenaires</Text>
            </View>
          </View>
        </View>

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
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.primary,
  },
  tagline: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  cityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
  },
  cityButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
  },
  chevron: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  cityPicker: {
    marginHorizontal: 16,
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: 8,
  },
  cityItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  cityItemSelected: {
    backgroundColor: Colors.tag,
  },
  cityItemText: {
    fontSize: 14,
    color: Colors.text,
  },
  cityItemTextSelected: {
    color: Colors.primary,
    fontWeight: '700',
  },
  statsBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.primary,
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.white,
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 16,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
    marginBottom: 4,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: Colors.textLight,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionCount: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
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
  impactCard: {
    margin: 16,
    backgroundColor: Colors.primaryDark,
    borderRadius: 16,
    padding: 20,
  },
  impactTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 16,
    textAlign: 'center',
  },
  impactStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  impactItem: {
    alignItems: 'center',
  },
  impactValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.secondaryLight,
  },
  impactLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
    textAlign: 'center',
  },
});
