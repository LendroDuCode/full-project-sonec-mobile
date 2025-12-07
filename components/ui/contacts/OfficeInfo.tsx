import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const OfficeInfo = () => {
  const handleGetDirections = () => {
    const address =
      "Cocody Riviera Palmeraie, Rue des Jardins, Abidjan, Côte d'Ivoire";
    const encodedAddress = encodeURIComponent(address);

    const url = Platform.select({
      ios: `maps:0,0?q=${encodedAddress}`,
      android: `geo:0,0?q=${encodedAddress}`,
      default: `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`,
    });

    Linking.openURL(url).catch(() => {
      Alert.alert(
        "Erreur",
        "Impossible d'ouvrir l'application de cartes. Veuillez installer une application de cartes.",
        [{ text: "OK" }],
      );
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nos bureaux</Text>

      <View style={styles.card}>
        {/* Section image/illustration */}
        <View style={styles.imageSection}>
          <FontAwesome5 name="map-marked-alt" size={48} color="#EA580C" />
        </View>

        <View style={styles.content}>
          {/* Adresse */}
          <View style={styles.infoItem}>
            <View style={styles.iconContainer}>
              <FontAwesome5 name="map-marker-alt" size={16} color="#EA580C" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Adresse principale</Text>
              <Text style={styles.infoText}>
                Cocody Riviera Palmeraie, Rue des Jardins
              </Text>
              <Text style={styles.infoText}>Abidjan, Côte d'Ivoire</Text>
            </View>
          </View>

          {/* Horaires */}
          <View style={styles.infoItem}>
            <View style={[styles.iconContainer, styles.clockIcon]}>
              <FontAwesome5 name="clock" size={16} color="#3B82F6" />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Horaires d'ouverture</Text>
              <Text style={styles.infoText}>
                Lundi - Vendredi: 8h00 - 18h00
              </Text>
              <Text style={styles.infoText}>Samedi: 9h00 - 14h00</Text>
              <Text style={styles.infoText}>Dimanche: Fermé</Text>
            </View>
          </View>

          {/* Bouton itinéraire */}
          <TouchableOpacity
            style={styles.directionsButton}
            onPress={handleGetDirections}
            activeOpacity={0.8}
          >
            <FontAwesome5
              name="directions"
              size={16}
              color="#1F2937"
              style={styles.directionsIcon}
            />
            <Text style={styles.directionsButtonText}>
              Obtenir l'itinéraire
            </Text>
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
    backgroundColor: "#F9FAFB",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E5E7EB", // gray-200
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  imageSection: {
    height: 120,
    backgroundColor: "#FFEDD5", // orange-100 à orange-50 gradient simulé
    alignItems: "center",
    justifyContent: "center",
    // Effet de gradient simulé avec un dégradé plus foncé en bas
    borderBottomWidth: 1,
    borderBottomColor: "#FDBA74", // orange-300
  },
  content: {
    padding: 20,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(234, 88, 12, 0.1)", // oskar-orange avec opacité
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    flexShrink: 0,
  },
  clockIcon: {
    backgroundColor: "#EFF6FF", // blue-100
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#6B7280", // oskar-grey
    lineHeight: 20,
  },
  directionsButton: {
    backgroundColor: "#F3F4F6", // oskar-light-grey
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  directionsIcon: {
    marginRight: 10,
  },
  directionsButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
  },
});

export default OfficeInfo;
