import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const FavoritesHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Mes Favoris</Text>

        <View style={styles.favoriteCountContainer}>
          <FontAwesome5 name="heart" size={14} color="#ef4444" />
          <Text style={styles.favoriteCount}>24</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Retrouvez toutes vos annonces sauvegardées
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 16, // px-4 (4 * 4 = 16)
    paddingVertical: 24, // py-6 (6 * 4 = 24)
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb", // border-gray-200
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8, // mb-2 (2 * 4 = 8)
  },
  title: {
    fontSize: 24, // text-2xl
    fontWeight: "700", // font-bold
    color: "#111827", // text-oskar-black
  },
  favoriteCountContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // espace entre l'icône et le texte
    backgroundColor: "#fef2f2", // bg-red-50
    paddingHorizontal: 12, // px-3 (3 * 4 = 12)
    paddingVertical: 8, // py-2 (2 * 4 = 8)
    borderRadius: 9999, // rounded-full
  },
  favoriteCount: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#dc2626", // text-red-600
  },
  subtitle: {
    fontSize: 14, // text-sm
    color: "#6b7280", // text-oskar-grey
  },
});

export default FavoritesHeader;
