import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface SortingBarProps {
  totalAds?: number;
  onSort: () => void;
}

export default function SortingBar({
  totalAds = 2847,
  onSort,
}: SortingBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.totalText}>
          <Text style={styles.totalNumber}>{totalAds}</Text> annonces trouvées
        </Text>

        <TouchableOpacity style={styles.sortBtn} onPress={onSort}>
          <FontAwesome5 name="sort-amount-down" size={16} color="#16a34a" />
          <Text style={styles.sortText}>Trier</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalText: {
    fontSize: 14,
    color: "#6b7280",
  },
  totalNumber: {
    fontWeight: "600",
    color: "#111827",
  },
  sortBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  sortText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
});
