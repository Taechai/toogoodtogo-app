import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';

function MenuItem({
  icon,
  label,
  value,
  onPress,
  isToggle,
  toggleValue,
  onToggle,
  color,
}: {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  isToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (v: boolean) => void;
  color?: string;
}) {
  return (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={isToggle ? 1 : 0.7}
      disabled={isToggle}
    >
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={[styles.menuLabel, color ? { color } : {}]}>{label}</Text>
      {isToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: Colors.border, true: Colors.primaryLight }}
          thumbColor={toggleValue ? Colors.primary : Colors.textLight}
        />
      ) : (
        <View style={styles.menuRight}>
          {value && <Text style={styles.menuValue}>{value}</Text>}
          <Text style={styles.menuChevron}>›</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Mon Profil</Text>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <Text style={styles.userName}>Utilisateur Baraka</Text>
          <Text style={styles.userEmail}>utilisateur@email.ma</Text>
          <TouchableOpacity style={styles.editProfileBtn}>
            <Text style={styles.editProfileText}>Modifier le profil</Text>
          </TouchableOpacity>
        </View>

        {/* Impact Card */}
        <View style={styles.impactCard}>
          <Text style={styles.impactTitle}>Mon impact environnemental</Text>
          <View style={styles.impactStats}>
            <View style={styles.impactItem}>
              <Text style={styles.impactEmoji}>🛍️</Text>
              <Text style={styles.impactValue}>3</Text>
              <Text style={styles.impactLabel}>Paniers sauves</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactEmoji}>💰</Text>
              <Text style={styles.impactValue}>225 MAD</Text>
              <Text style={styles.impactLabel}>Economies</Text>
            </View>
            <View style={styles.impactItem}>
              <Text style={styles.impactEmoji}>🌱</Text>
              <Text style={styles.impactValue}>4.5 kg</Text>
              <Text style={styles.impactLabel}>CO2 evite</Text>
            </View>
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Compte</Text>
          <View style={styles.menuGroup}>
            <MenuItem icon="📍" label="Adresse de livraison" value="Casablanca" onPress={() => {}} />
            <MenuItem icon="💳" label="Moyens de paiement" onPress={() => {}} />
            <MenuItem icon="🔔" label="Notifications" isToggle toggleValue={notifications} onToggle={setNotifications} />
            <MenuItem icon="📌" label="Geolocalisation" isToggle toggleValue={locationEnabled} onToggle={setLocationEnabled} />
          </View>
        </View>

        {/* Language Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.menuGroup}>
            <MenuItem icon="🌍" label="Langue" value="Francais" onPress={() => {}} />
            <MenuItem icon="🏙️" label="Ville par defaut" value="Casablanca" onPress={() => {}} />
          </View>
        </View>

        {/* Business Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Espace professionnel</Text>
          <View style={styles.menuGroup}>
            <MenuItem
              icon="🏪"
              label="Tableau de bord commercant"
              onPress={() => router.push('/business/dashboard')}
            />
            <MenuItem icon="➕" label="Inscrire mon etablissement" onPress={() => {}} />
          </View>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Aide & Support</Text>
          <View style={styles.menuGroup}>
            <MenuItem icon="❓" label="FAQ" onPress={() => {}} />
            <MenuItem icon="📩" label="Nous contacter" onPress={() => {}} />
            <MenuItem icon="⭐" label="Noter l'application" onPress={() => {}} />
            <MenuItem icon="📄" label="Conditions d'utilisation" onPress={() => {}} />
          </View>
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <View style={styles.menuGroup}>
            <MenuItem icon="🚪" label="Se deconnecter" color={Colors.danger} onPress={() => {}} />
          </View>
        </View>

        <Text style={styles.version}>Baraka Food v1.0.0 — Fait avec ❤️ au Maroc</Text>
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
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 40,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  userEmail: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  editProfileBtn: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  editProfileText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  impactCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: Colors.primary,
    borderRadius: 16,
    padding: 18,
  },
  impactTitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginBottom: 14,
  },
  impactStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  impactItem: {
    alignItems: 'center',
  },
  impactEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  impactValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.white,
  },
  impactLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
    textAlign: 'center',
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  menuGroup: {
    backgroundColor: Colors.card,
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: 12,
  },
  menuIcon: {
    fontSize: 20,
    width: 28,
    textAlign: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  menuValue: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  menuChevron: {
    fontSize: 20,
    color: Colors.textLight,
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textLight,
    marginTop: 8,
  },
});
