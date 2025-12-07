import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const PerformanceSection = () => {
  return (
    <View style={styles.section}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Performances ce mois</Text>

          <View style={styles.iconCircle}>
            <FontAwesome5 name="chart-line" size={20} color="#fff" />
          </View>
        </View>

        {/* Grid */}
        <View style={styles.grid}>
          <StatCard number="2.4K" label="Vues totales" percent="+18%" />
          <StatCard number="87" label="Messages reçus" percent="+24%" />
          <StatCard number="156" label="Favoris ajoutés" percent="+32%" />
          <StatCard number="5" label="Ventes réalisées" percent="+12%" />
        </View>
      </View>
    </View>
  );
};

const StatCard = ({ number, label, percent }: any) => (
  <View style={styles.card}>
    <Text style={styles.number}>{number}</Text>
    <Text style={styles.label}>{label}</Text>

    <View style={styles.percentRow}>
      <FontAwesome5 name="arrow-up" size={12} color="#fff" />
      <Text style={styles.percentText}>{percent}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  container: {
    backgroundColor: "#f97316",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
  iconCircle: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 16,
    borderRadius: 14,
  },
  number: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  label: {
    color: "#fdeedc",
    fontSize: 13,
  },
  percentRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 4,
  },
  percentText: {
    color: "#fff",
    fontSize: 12,
  },
});

export default PerformanceSection;
