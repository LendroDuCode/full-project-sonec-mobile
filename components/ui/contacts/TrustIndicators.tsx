import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  SafeAreaView,
} from "react-native";

const TrustIndicators = () => {
  const { width } = Dimensions.get("window");
  const cardWidth = (width - 32 - 16) / 2; // 32px padding + 16px gap

  const indicators = [
    {
      value: "50K+",
      label: "Utilisateurs actifs",
      color: "#FF6B35",
    },
    {
      value: "98%",
      label: "Satisfaction client",
      color: "#34C759",
    },
    {
      value: "24/7",
      label: "Support disponible",
      color: "#007AFF",
    },
    {
      value: "2h",
      label: "Temps de réponse",
      color: "#AF52DE",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Ils nous font confiance</Text>

        <View style={styles.gridContainer}>
          <View style={styles.row}>
            <View style={[styles.card, { width: cardWidth }]}>
              <Text style={[styles.value, { color: "#FF6B35" }]}>50K+</Text>
              <Text style={styles.label}>Utilisateurs actifs</Text>
            </View>

            <View style={[styles.card, { width: cardWidth }]}>
              <Text style={[styles.value, { color: "#34C759" }]}>98%</Text>
              <Text style={styles.label}>Satisfaction client</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles.card, { width: cardWidth }]}>
              <Text style={[styles.value, { color: "#007AFF" }]}>24/7</Text>
              <Text style={styles.label}>Support disponible</Text>
            </View>

            <View style={[styles.card, { width: cardWidth }]}>
              <Text style={[styles.value, { color: "#AF52DE" }]}>2h</Text>
              <Text style={styles.label}>Temps de réponse</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1A1A1A",
    marginBottom: 16,
  },
  gridContainer: {
    gap: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5EA",
    // Shadow for iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
  },
  value: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    color: "#666666",
    textAlign: "center",
  },
});

export default TrustIndicators;
