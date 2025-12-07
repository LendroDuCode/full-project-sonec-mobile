import React from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const HeroContact = () => {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Icône */}
        <View style={styles.iconContainer}>
          <FontAwesome5 name="headset" size={30} color="#FFFFFF" />
        </View>

        {/* Titre */}
        <Text style={styles.title}>Contactez-nous</Text>

        {/* Sous-titre */}
        <Text style={styles.subtitle}>
          Notre équipe est à votre écoute pour répondre à toutes vos questions
          et vous accompagner
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EA580C", // orange-600 approximatif
    paddingHorizontal: 16,
    paddingVertical: 32,
    // Gradient simulé avec un fond orange plus foncé en bas
    backgroundColor: "#EA580C",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: "hidden",
    position: "relative",
  },
  content: {
    alignItems: "center",
    textAlign: "center",
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    // Effet backdrop-blur (simulé avec une bordure)
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    maxWidth: 300,
    lineHeight: 20,
  },
});

export default HeroContact;
