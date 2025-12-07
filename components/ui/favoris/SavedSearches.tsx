import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface SavedSearch {
  id: string;
  title: string;
  location: string;
  priceRange: string;
  type?: "sale" | "exchange" | "donation";
  newResults: number;
  notificationsEnabled: boolean;
}

interface SavedSearchesProps {
  title?: string;
  manageButtonText?: string;
  searches?: SavedSearch[];
  onManagePress?: () => void;
  onSearchPress?: (search: SavedSearch) => void;
  onToggleNotifications?: (id: string, enabled: boolean) => void;
}

const SavedSearches: React.FC<SavedSearchesProps> = ({
  title = "Recherches sauvegardées",
  manageButtonText = "Gérer",
  searches = defaultSearches,
  onManagePress,
  onSearchPress,
  onToggleNotifications,
}) => {
  const [localSearches, setLocalSearches] = useState<SavedSearch[]>(searches);

  const handleToggleNotifications = (id: string, enabled: boolean) => {
    const updatedSearches = localSearches.map((search) =>
      search.id === id ? { ...search, notificationsEnabled: enabled } : search,
    );
    setLocalSearches(updatedSearches);

    if (onToggleNotifications) {
      onToggleNotifications(id, enabled);
    }
  };

  const handleSearchPress = (search: SavedSearch) => {
    if (onSearchPress) {
      onSearchPress(search);
    }
  };

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onManagePress}>
          <Text style={styles.manageButtonText}>{manageButtonText}</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des recherches */}
      <View style={styles.searchesList}>
        {localSearches.map((search) => (
          <TouchableOpacity
            key={search.id}
            style={styles.searchCard}
            onPress={() => handleSearchPress(search)}
            activeOpacity={0.7}
          >
            {/* Partie gauche : Icône et informations */}
            <View style={styles.searchInfo}>
              <FontAwesome5
                name="search"
                size={18}
                color={colors.textGrey || "#6b7280"}
                style={styles.searchIcon}
              />

              <View style={styles.searchDetails}>
                <Text style={styles.searchTitle} numberOfLines={1}>
                  {search.title}
                </Text>
                <Text style={styles.searchSubtitle} numberOfLines={1}>
                  {search.location} • {search.priceRange}
                </Text>
              </View>
            </View>

            {/* Partie droite : Badge et notifications */}
            <View style={styles.searchActions}>
              {/* Badge pour nouveaux résultats */}
              {search.newResults > 0 && (
                <View style={styles.newResultsBadge}>
                  <Text style={styles.newResultsText}>{search.newResults}</Text>
                </View>
              )}

              {/* Bouton/switch de notifications */}
              <TouchableOpacity
                onPress={() =>
                  handleToggleNotifications(
                    search.id,
                    !search.notificationsEnabled,
                  )
                }
                style={styles.notificationButton}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <FontAwesome5
                  name={search.notificationsEnabled ? "bell" : "bell-slash"}
                  size={20}
                  color={
                    search.notificationsEnabled
                      ? colors.primary
                      : colors.textGrey
                  }
                />
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Données par défaut
const defaultSearches: SavedSearch[] = [
  {
    id: "1",
    title: "iPhone 13",
    location: "Cocody",
    priceRange: "200k-400k FCFA",
    type: "sale",
    newResults: 5,
    notificationsEnabled: true,
  },
  {
    id: "2",
    title: "Vélo électrique",
    location: "Plateau",
    priceRange: "Tous prix",
    type: "sale",
    newResults: 2,
    notificationsEnabled: true,
  },
  {
    id: "3",
    title: "Meubles salon",
    location: "Yopougon",
    priceRange: "Échange",
    type: "exchange",
    newResults: 0,
    notificationsEnabled: false,
  },
  {
    id: "4",
    title: "Livres scolaire",
    location: "Abobo",
    priceRange: "Gratuit",
    type: "donation",
    newResults: 3,
    notificationsEnabled: true,
  },
  {
    id: "5",
    title: "Ordinateur portable",
    location: "Marcory",
    priceRange: "500k-800k FCFA",
    type: "sale",
    newResults: 0,
    notificationsEnabled: true,
  },
];

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16, // mb-4
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "700",
    color: colors.textBlack || "#111827",
  },
  manageButtonText: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.secondary || "#ea580c", // text-oskar-orange
  },
  searchesList: {
    gap: 12, // space-y-3 (3 * 4 = 12)
  },
  searchCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.bgLightGrey || "#f9fafb", // bg-oskar-light-grey
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
  },
  searchInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12, // gap-3
  },
  searchIcon: {
    width: 24,
  },
  searchDetails: {
    flex: 1,
  },
  searchTitle: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    marginBottom: 2,
  },
  searchSubtitle: {
    fontSize: 12, // text-xs
    color: colors.textGrey || "#6b7280",
  },
  searchActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8, // gap-2
  },
  newResultsBadge: {
    width: 24, // w-6
    height: 24, // h-6
    borderRadius: 12,
    backgroundColor: "#ef4444", // red-500
    alignItems: "center",
    justifyContent: "center",
  },
  newResultsText: {
    color: colors.white,
    fontSize: 12, // text-xs
    fontWeight: "700",
  },
  notificationButton: {
    padding: 4,
  },
});

export default SavedSearches;
