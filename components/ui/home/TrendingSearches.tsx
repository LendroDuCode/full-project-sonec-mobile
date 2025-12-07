import React from "react";
import { View, Text, StyleSheet } from "react-native";

// Liste des recherches populaires
const trendingSearches = [
  "iPhone 14",
  "MacBook",
  "PlayStation 5",
  "Vélo électrique",
  "Canapé",
  "Table à manger",
  "Samsung TV",
  "Réfrigérateur",
];

export default function TrendingSearches() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recherches populaires</Text>
      <View style={styles.tagsContainer}>
        {trendingSearches.map((search, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{search}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827", // text-oskar-black
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8, // équivalent de gap-2
  },
  tag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#f9fafb", // bg-oskar-light-grey
    borderRadius: 999, // pour un "full rounded"
  },
  tagText: {
    fontSize: 12,
    color: "#111827", // text-oskar-black
    fontWeight: "500",
  },
});
