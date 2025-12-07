import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const safetyTips = [
  "Vérifiez l'état du produit avant paiement",
  "Rencontrez le vendeur dans un lieu public",
  "Ne payez jamais à l'avance sans garantie",
  "Signalez toute activité suspecte",
];

export default function SafetyTips() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <FontAwesome5 name="shield-alt" size={20} color="#ef4444" />
          </View>
          <View>
            <Text style={styles.title}>Achetez en toute sécurité</Text>
            <Text style={styles.subtitle}>Suivez nos recommandations</Text>
          </View>
        </View>

        <View style={styles.tipsList}>
          {safetyTips.map((tip, index) => (
            <View key={index} style={styles.tipRow}>
              {/* ✅ Supprime le {" "} ici — il cause l’erreur */}
              <FontAwesome5 name="check-circle" size={16} color="#16a34a" />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#f9fafb",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#fee2e2",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fee2e2",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280",
  },
  tipsList: {
    gap: 12,
  },
  tipRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12, // 👈 cet espace remplace le {" "}
  },
  tipText: {
    fontSize: 14,
    color: "#111827",
    flex: 1,
  },
});
