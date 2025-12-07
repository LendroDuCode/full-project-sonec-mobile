import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const VerificationBadgesSolid = () => {
  const badges = [
    {
      id: 1,
      title: "Vérifié",
      description: "Identité confirmée",
      icon: "shield-alt",
      iconBg: "#34C759",
      bgColor: "#F0FDF4", // green-50 solide
      borderColor: "#BBF7D0",
    },
    {
      id: 2,
      title: "Top Vendeur",
      description: "+40 ventes",
      icon: "star",
      iconBg: "#FF6B35",
      bgColor: "#FFF7ED", // orange-50 solide
      borderColor: "#FED7AA",
    },
    {
      id: 3,
      title: "Réponse rapide",
      description: "Moins de 1h",
      icon: "bolt",
      iconBg: "#007AFF",
      bgColor: "#EFF6FF", // blue-50 solide
      borderColor: "#BFDBFE",
    },
    {
      id: 4,
      title: "Fiable",
      description: "100% positif",
      icon: "heart",
      iconBg: "#AF52DE",
      bgColor: "#FAF5FF", // purple-50 solide
      borderColor: "#E9D5FF",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Badges & Certifications</Text>

        <View style={styles.grid}>
          {badges.map((badge) => (
            <View
              key={badge.id}
              style={[
                styles.badgeCard,
                {
                  backgroundColor: badge.bgColor,
                  borderColor: badge.borderColor,
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: badge.iconBg },
                ]}
              >
                <FontAwesome5 name={badge.icon} size={20} color="#FFFFFF" />
              </View>

              <View style={styles.badgeContent}>
                <Text style={styles.badgeTitle}>{badge.title}</Text>
                <Text style={styles.badgeDescription}>{badge.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  badgeCard: {
    flex: 1,
    minWidth: "48%", // Pour 2 colonnes
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    marginBottom: 12,
    alignItems: "center",
    minHeight: 140,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  badgeContent: {
    alignItems: "center",
  },
  badgeTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1A1A1A",
    textAlign: "center",
  },
  badgeDescription: {
    fontSize: 12,
    color: "#666666",
    marginTop: 4,
    textAlign: "center",
  },
});

export { VerificationBadgesSolid };
