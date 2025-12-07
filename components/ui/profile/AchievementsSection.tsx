import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";

export default function AchievementsSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Réalisations</Text>

      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconBox}>
            <FontAwesome5 name="trophy" size={28} color="#fff" />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Niveau Vendeur Expert</Text>
            <Text style={styles.subtitle}>Débloquez plus d'avantages</Text>
          </View>
        </View>

        {/* Progression */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>Progression</Text>
            <Text style={styles.progressValue}>75%</Text>
          </View>

          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>

          <Text style={styles.progressNote}>
            Plus que 10 ventes pour le niveau suivant
          </Text>
        </View>

        {/* Badges */}
        <View style={styles.badgeGrid}>
          <View style={styles.badgeItem}>
            <FontAwesome5 name="medal" size={26} color="#FBBF24" />
            <Text style={styles.badgeText}>Premier vendeur</Text>
          </View>

          <View style={styles.badgeItem}>
            <FontAwesome5 name="fire" size={26} color="#F97316" />
            <Text style={styles.badgeText}>Série de 7j</Text>
          </View>

          <View style={styles.badgeItem}>
            <FontAwesome5 name="comments" size={26} color="#3B82F6" />
            <Text style={styles.badgeText}>100 messages</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#F3E8FF",
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: "#E9D5FF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },

  iconBox: {
    width: 64,
    height: 64,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 16,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitle: {
    fontSize: 12,
    color: "#6B7280",
  },

  progressCard: {
    backgroundColor: "rgba(255,255,255,0.6)",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  progressText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },

  progressValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#7C3AED",
  },

  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    width: "75%",
    height: "100%",
    backgroundColor: "#7C3AED",
  },

  progressNote: {
    marginTop: 6,
    fontSize: 10,
    color: "#6B7280",
  },

  badgeGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  badgeItem: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.6)",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 4,
  },

  badgeText: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "600",
    color: "#111827",
  },
});
