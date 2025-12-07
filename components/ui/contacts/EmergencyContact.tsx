import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const EmergencyContact = () => {
  const [isEmergencyPressed, setIsEmergencyPressed] = useState(false);
  const [isReportPressed, setIsReportPressed] = useState(false);

  const handleEmergencyCall = () => {
    setIsEmergencyPressed(true);

    Alert.alert(
      "Appel d'urgence",
      "Voulez-vous appeler le support d'urgence ?",
      [
        {
          text: "Annuler",
          style: "cancel",
          onPress: () => setIsEmergencyPressed(false),
        },
        {
          text: "Appeler",
          style: "default",
          onPress: () => {
            Linking.openURL("tel:+2250700000000").catch(() => {
              Alert.alert("Erreur", "Impossible de passer un appel.");
              setIsEmergencyPressed(false);
            });
          },
        },
      ],
    );

    setTimeout(() => setIsEmergencyPressed(false), 300);
  };

  const handleReportProblem = () => {
    setIsReportPressed(true);

    Alert.alert(
      "Signaler un problème",
      "Comment souhaitez-vous signaler ce problème ?",
      [
        {
          text: "Formulaire en ligne",
          style: "default",
          onPress: () => {
            // Navigation vers le formulaire de signalement
            console.log("Ouvrir formulaire de signalement");
            // router.push("/report");
          },
        },
        {
          text: "Email",
          onPress: () => {
            Linking.openURL("mailto:urgence@oskar.ci").catch(() => {
              Alert.alert(
                "Erreur",
                "Impossible d'ouvrir l'application de messagerie.",
              );
            });
          },
        },
        {
          text: "Annuler",
          style: "cancel",
        },
      ],
    );

    setTimeout(() => setIsReportPressed(false), 300);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* En-tête */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <FontAwesome5
              name="exclamation-triangle"
              size={20}
              color="#FFFFFF"
            />
          </View>
          <View style={styles.headerContent}>
            <Text style={styles.title}>Urgence ou signalement</Text>
            <Text style={styles.description}>
              Si vous rencontrez un problème urgent ou souhaitez signaler un
              contenu inapproprié, contactez-nous immédiatement
            </Text>
          </View>
        </View>

        {/* Boutons d'action */}
        <View style={styles.buttonsContainer}>
          {/* Bouton d'appel d'urgence */}
          <TouchableOpacity
            style={[
              styles.emergencyButton,
              isEmergencyPressed && styles.emergencyButtonPressed,
            ]}
            onPress={handleEmergencyCall}
            onPressIn={() => setIsEmergencyPressed(true)}
            onPressOut={() => setIsEmergencyPressed(false)}
            activeOpacity={0.9}
          >
            <View style={styles.buttonContent}>
              <FontAwesome5
                name="phone"
                size={16}
                color="#FFFFFF"
                style={styles.buttonIcon}
              />
              <Text style={styles.emergencyButtonText}>Appel d'urgence</Text>
            </View>
          </TouchableOpacity>

          {/* Bouton de signalement */}
          <TouchableOpacity
            style={[
              styles.reportButton,
              isReportPressed && styles.reportButtonPressed,
            ]}
            onPress={handleReportProblem}
            onPressIn={() => setIsReportPressed(true)}
            onPressOut={() => setIsReportPressed(false)}
            activeOpacity={0.9}
          >
            <View style={styles.buttonContent}>
              <FontAwesome5
                name="flag"
                size={16}
                color="#DC2626"
                style={styles.buttonIcon}
              />
              <Text style={styles.reportButtonText}>Signaler un problème</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#FFFFFF",
  },
  card: {
    backgroundColor: "#FFF7ED", // from-red-50 to-orange-50
    borderRadius: 16,
    padding: 24,
    borderWidth: 2,
    borderColor: "#FECACA", // red-100
    // Effet de gradient simulé
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: "#DC2626", // red-500
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
    flexShrink: 0,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#6B7280", // oskar-grey
    lineHeight: 20,
  },
  buttonsContainer: {
    gap: 12,
  },
  emergencyButton: {
    backgroundColor: "#DC2626", // red-500
    borderRadius: 12,
    paddingVertical: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  emergencyButtonPressed: {
    backgroundColor: "#B91C1C", // red-600
    transform: [{ scale: 0.98 }],
  },
  reportButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: "#DC2626", // red-500
  },
  reportButtonPressed: {
    backgroundColor: "#FEF2F2", // red-50
    borderColor: "#B91C1C", // red-600
    transform: [{ scale: 0.98 }],
  },
  buttonContent: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonIcon: {
    marginRight: 10,
  },
  emergencyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  reportButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#DC2626", // red-500
  },
});

export default EmergencyContact;
