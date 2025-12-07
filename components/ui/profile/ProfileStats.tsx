import React from "react";
import { View, Text, StyleSheet } from "react-native";

const ProfileStats = () => {
  return (
    <View style={styles.container}>
      <View style={styles.statsCard}>
        <View style={styles.statsGrid}>
          {/* Première colonne - Annonces */}
          <View style={styles.statColumn}>
            <Text style={styles.statValue}>48</Text>
            <Text style={styles.statLabel}>Annonces</Text>
          </View>

          {/* Séparateur vertical */}
          <View style={styles.divider} />

          {/* Deuxième colonne - Vendues */}
          <View style={styles.statColumn}>
            <Text style={[styles.statValue, styles.greenText]}>42</Text>
            <Text style={styles.statLabel}>Vendues</Text>
          </View>

          {/* Séparateur vertical */}
          <View style={styles.divider} />

          {/* Troisième colonne - Échanges */}
          <View style={styles.statColumn}>
            <Text style={[styles.statValue, styles.blueText]}>15</Text>
            <Text style={styles.statLabel}>Échanges</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    marginTop: -48, // -mt-12 (12 * 4 = 48)
    marginBottom: 24, // mb-6 (6 * 4 = 24)
  },
  statsCard: {
    backgroundColor: "#FFFFFF", // bg-white
    borderRadius: 16, // rounded-2xl
    padding: 16, // p-4
    // Shadow pour iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    // Elevation pour Android
    elevation: 8,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statColumn: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 8, // px-2
  },
  statValue: {
    fontSize: 28, // text-2xl
    fontWeight: "bold",
    color: "#1A1A1A", // text-oskar-black
    marginBottom: 4, // mb-1
  },
  greenText: {
    color: "#34C759", // text-oskar-green
  },
  blueText: {
    color: "#007AFF", // text-oskar-blue
  },
  statLabel: {
    fontSize: 12, // text-xs
    color: "#666666", // text-oskar-grey
  },
  divider: {
    width: 1,
    backgroundColor: "#E5E5EA", // divide-gray-200
    height: "100%",
  },
});

export default ProfileStats;
