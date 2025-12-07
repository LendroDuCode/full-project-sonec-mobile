import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);
  const [hoveredStar, setHoveredStar] = useState(0);

  const handleStarPress = (starIndex: number) => {
    setRating(starIndex + 1);
  };

  const handleSubmit = () => {
    if (rating === 0) {
      Alert.alert(
        "Évaluation requise",
        "Veuillez sélectionner une note avant de soumettre.",
        [{ text: "OK" }],
      );
      return;
    }

    Alert.alert(
      "Merci pour votre retour !",
      `Vous avez attribué ${rating} étoile${rating > 1 ? "s" : ""}. Votre avis nous aide à améliorer nos services.`,
      [
        {
          text: "Annuler",
          style: "cancel",
          onPress: () => setRating(0),
        },
        {
          text: "Confirmer",
          style: "default",
          onPress: () => {
            // Ici, vous enverriez normalement l'évaluation à votre backend
            console.log(`Évaluation soumise: ${rating} étoiles`);

            // Réinitialiser après soumission
            setTimeout(() => {
              setRating(0);
              Alert.alert(
                "Évaluation enregistrée",
                "Merci pour votre retour précieux !",
                [{ text: "OK" }],
              );
            }, 500);
          },
        },
      ],
    );
  };

  const renderStar = (index: number) => {
    const starNumber = index + 1;
    const isFilled = starNumber <= rating;
    const isHovered = starNumber <= hoveredStar;

    return (
      <TouchableOpacity
        key={index}
        style={[
          styles.starButton,
          (isFilled || isHovered) && styles.starButtonActive,
        ]}
        onPress={() => handleStarPress(index)}
        onPressIn={() => setHoveredStar(starNumber)}
        onPressOut={() => setHoveredStar(0)}
        activeOpacity={0.8}
      >
        <FontAwesome5
          name={isFilled ? "star" : "star"}
          size={24}
          color={isFilled || isHovered ? "#F59E0B" : "#9CA3AF"}
          solid={isFilled}
        />
      </TouchableOpacity>
    );
  };

  const getRatingText = () => {
    if (rating === 0) return "Sélectionnez votre note";

    const ratings = [
      "Très déçu",
      "Déçu",
      "Moyen",
      "Satisfait",
      "Très satisfait",
    ];

    return ratings[rating - 1];
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* En-tête */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name="star" size={18} color="#8B5CF6" />
          </View>
          <View>
            <Text style={styles.title}>Évaluez notre service</Text>
            <Text style={styles.subtitle}>
              Votre avis nous aide à nous améliorer
            </Text>
          </View>
        </View>

        {/* Étoiles */}
        <View style={styles.starsContainer}>
          {[...Array(5)].map((_, index) => renderStar(index))}
        </View>

        {/* Texte d'évaluation */}
        <Text style={styles.ratingText}>{getRatingText()}</Text>

        {/* Bouton de soumission */}
        <TouchableOpacity
          style={[styles.submitButton, rating > 0 && styles.submitButtonActive]}
          onPress={handleSubmit}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.submitButtonText,
              rating > 0 && styles.submitButtonTextActive,
            ]}
          >
            Soumettre mon avis
          </Text>
        </TouchableOpacity>

        {/* Note de confidentialité */}
        <View style={styles.privacyNote}>
          <FontAwesome5 name="lock" size={12} color="#9CA3AF" />
          <Text style={styles.privacyText}>Votre évaluation est anonyme</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#F3F4F6", // oskar-light-grey
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#EDE9FE", // purple-100
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280", // oskar-grey
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginBottom: 16,
  },
  starButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#E5E7EB", // gray-200
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  starButtonActive: {
    borderColor: "#FBBF24", // yellow-400
    backgroundColor: "#FEF3C7", // yellow-50
  },
  ratingText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 20,
    fontStyle: "italic",
  },
  submitButton: {
    backgroundColor: "#F3F4F6", // oskar-light-grey
    borderRadius: 12,
    paddingVertical: 16,
  },
  submitButtonActive: {
    backgroundColor: "#1F2937",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
    textAlign: "center",
  },
  submitButtonTextActive: {
    color: "#FFFFFF",
  },
  privacyNote: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
  },
  privacyText: {
    fontSize: 12,
    color: "#9CA3AF",
  },
});

export default FeedbackSection;
