// app/browse.tsx
import BottomNav from "@/components/layouts/BottomNav";
import Header from "@/components/layouts/Header";
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function BrowsePage() {
  return (
    <View style={styles.container}>
      <Header title="Parcourir" showBackButton={true} />
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Page de Parcourir</Text>
        <Text style={styles.text}>
          Cette page permet de rechercher et parcourir toutes les annonces.
        </Text>
      </ScrollView>
      <BottomNav currentRoute="browse" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#666",
  },
});
