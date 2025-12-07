import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5, AntDesign } from "@expo/vector-icons";

export default function DownloadPrompt() {
  return (
    <View style={styles.container}>
      {/* Utilisation d'un View simple avec fond vert unie */}
      <View style={styles.gradientCard}>
        {/* Icône téléphone */}
        <View style={styles.iconCircle}>
          <FontAwesome5 name="mobile-alt" size={28} color="#fff" />
        </View>

        {/* Texte */}
        <Text style={styles.title}>Téléchargez l'application</Text>
        <Text style={styles.subtitle}>
          Accédez à plus de fonctionnalités et notifications en temps réel
        </Text>

        {/* Boutons App Store & Play Store */}
        <View style={styles.buttonsRow}>
          {/* App Store */}
          <TouchableOpacity style={styles.storeButton}>
            <AntDesign name="apple1" size={20} color="#000" />
            <View style={styles.storeTextContainer}>
              <Text style={styles.storeLabel}>Télécharger sur</Text>
              <Text style={styles.storeName}>App Store</Text>
            </View>
          </TouchableOpacity>

          {/* Play Store */}
          <TouchableOpacity style={styles.storeButton}>
            <AntDesign name="google" size={20} color="#000" />
            <View style={styles.storeTextContainer}>
              <Text style={styles.storeLabel}>Télécharger sur</Text>
              <Text style={styles.storeName}>Play Store</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  gradientCard: {
    backgroundColor: "#16a34a", // ✅ Remplace le dégradé par une couleur unie
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 12,
    color: "#dbeafe",
    marginBottom: 24,
    textAlign: "center",
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
  },
  storeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  storeTextContainer: {
    alignItems: "flex-start",
  },
  storeLabel: {
    fontSize: 10,
    color: "#6b7280",
  },
  storeName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
});
