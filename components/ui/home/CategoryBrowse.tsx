import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

// Types
interface Category {
  name: string;
  count: number;
  icon: keyof typeof FontAwesome5.glyphMap; // garantit que l'icône existe
  bgColor: string;
  iconColor: string;
}

// Données
const categories: Category[] = [
  {
    name: "Électronique",
    count: 1245,
    icon: "laptop",
    bgColor: "#dbeafe", // bg-blue-100
    iconColor: "#2563eb", // text-oskar-blue (à ajuster selon ta palette)
  },
  {
    name: "Mode",
    count: 892,
    icon: "tshirt",
    bgColor: "#ede9fe", // bg-purple-100
    iconColor: "#7c3aed", // text-purple-500
  },
  {
    name: "Maison",
    count: 456,
    icon: "home",
    bgColor: "#dcfce7", // bg-green-100
    iconColor: "#16a34a", // text-oskar-green
  },
  {
    name: "Véhicules",
    count: 234,
    icon: "car",
    bgColor: "#ffedd5", // bg-orange-100
    iconColor: "#ea580c", // text-oskar-orange
  },
  {
    name: "Sports",
    count: 178,
    icon: "futbol",
    bgColor: "#fee2e2", // bg-red-100
    iconColor: "#dc2626", // text-red-500
  },
  {
    name: "Livres",
    count: 312,
    icon: "book",
    bgColor: "#fef3c7", // bg-yellow-100
    iconColor: "#ca8a04", // text-yellow-600
  },
];

export default function CategoryBrowse() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explorer par catégorie</Text>

      {/* Grille 3 colonnes */}
      <View style={styles.grid}>
        {categories.map((cat, index) => (
          <View key={index} style={styles.categoryCard}>
            <View
              style={[styles.iconContainer, { backgroundColor: cat.bgColor }]}
            >
              <FontAwesome5 name={cat.icon} size={20} color={cat.iconColor} />
            </View>
            <Text style={styles.categoryName}>{cat.name}</Text>
            <Text style={styles.categoryCount}>{cat.count}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.seeAllButton}>
        <Text style={styles.seeAllText}>Voir toutes les catégories</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#f9fafb", // bg-oskar-light-grey
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827", // text-oskar-black
    marginBottom: 16,
    textAlign: "left",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12, // équivalent de gap-3
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "30%", // approximatif pour 3 colonnes avec gap
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb", // border-gray-200
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827", // text-oskar-black
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 11,
    color: "#6b7280", // text-oskar-grey
  },
  seeAllButton: {
    width: "100%",
    marginTop: 16,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827", // text-oskar-black
  },
});
