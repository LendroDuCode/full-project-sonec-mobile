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

const SocialMedia = () => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const socialPlatforms = [
    {
      id: "facebook",
      icon: "facebook-f" as const,
      name: "Facebook",
      followers: "25K abonnés",
      color: "#1877F2", // Facebook blue
      bgColor: "#FFFFFF",
      hoverBorderColor: "#1877F2",
      hoverBgColor: "#E7F3FF",
      url: "https://facebook.com/oskar-market",
    },
    {
      id: "instagram",
      icon: "instagram" as const,
      name: "Instagram",
      followers: "18K abonnés",
      color: "#E4405F", // Instagram pink
      gradient: true,
      gradientColors: ["#833AB4", "#E1306C", "#F77737"], // Instagram gradient
      bgColor: "#FFFFFF",
      hoverBorderColor: "#E4405F",
      hoverBgColor: "#FFEFF3",
      url: "https://instagram.com/oskar-market",
    },
    {
      id: "twitter",
      icon: "twitter" as const,
      name: "Twitter",
      followers: "12K abonnés",
      color: "#1DA1F2", // Twitter blue
      bgColor: "#FFFFFF",
      hoverBorderColor: "#1DA1F2",
      hoverBgColor: "#E8F5FE",
      url: "https://twitter.com/oskar-market",
    },
    {
      id: "youtube",
      icon: "youtube" as const,
      name: "YouTube",
      followers: "8K abonnés",
      color: "#FF0000", // YouTube red
      bgColor: "#FFFFFF",
      hoverBorderColor: "#FF0000",
      hoverBgColor: "#FFE5E5",
      url: "https://youtube.com/c/oskar-market",
    },
  ];

  const handlePress = async (url: string, id: string) => {
    setActiveCard(id);

    // Réinitialiser après un délai
    setTimeout(() => setActiveCard(null), 300);

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          "Lien non disponible",
          "Impossible d'ouvrir ce lien. L'application associée n'est pas installée.",
          [{ text: "OK" }],
        );
      }
    } catch (error) {
      console.error("Erreur lors de l'ouverture du lien:", error);
      Alert.alert("Erreur", "Impossible d'ouvrir le lien.");
    }
  };

  const handlePressIn = (id: string) => {
    setActiveCard(id);
  };

  const handlePressOut = () => {
    setTimeout(() => setActiveCard(null), 100);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suivez-nous sur les réseaux sociaux</Text>

      <View style={styles.grid}>
        {socialPlatforms.map((platform) => {
          const isActive = activeCard === platform.id;

          return (
            <TouchableOpacity
              key={platform.id}
              style={[
                styles.card,
                isActive && {
                  borderColor: platform.hoverBorderColor,
                  backgroundColor: platform.hoverBgColor,
                  transform: [{ scale: 0.97 }],
                },
              ]}
              onPress={() => handlePress(platform.url, platform.id)}
              onPressIn={() => handlePressIn(platform.id)}
              onPressOut={handlePressOut}
              activeOpacity={0.9}
            >
              {/* Icône avec fond coloré */}
              {platform.gradient ? (
                <View style={[styles.iconContainer, styles.iconGradient]}>
                  <View style={styles.gradientOverlay}>
                    <FontAwesome5
                      name={platform.icon}
                      size={26}
                      color="#FFFFFF"
                    />
                  </View>
                </View>
              ) : (
                <View
                  style={[
                    styles.iconContainer,
                    { backgroundColor: platform.color },
                    isActive && styles.iconContainerActive,
                  ]}
                >
                  <FontAwesome5
                    name={platform.icon}
                    size={26}
                    color="#FFFFFF"
                  />
                </View>
              )}

              {/* Nom de la plateforme */}
              <Text style={styles.platformName}>{platform.name}</Text>

              {/* Nombre d'abonnés */}
              <Text style={styles.followersText}>{platform.followers}</Text>

              {/* Indicateur visuel d'interaction */}
              {isActive && (
                <View style={styles.activeIndicator}>
                  <FontAwesome5
                    name="external-link-alt"
                    size={10}
                    color={platform.color}
                  />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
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
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 16,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  card: {
    width: "48%", // Pour 2 colonnes
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB", // gray-200
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    position: "relative",
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainerActive: {
    transform: [{ scale: 1.1 }],
  },
  iconGradient: {
    backgroundColor: "#833AB4", // Couleur de base pour le gradient
    overflow: "hidden",
    position: "relative",
  },
  gradientOverlay: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    // Le gradient d'Instagram est simulé avec un overlay
    backgroundColor: "rgba(131, 58, 180, 0.9)",
  },
  platformName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
    marginBottom: 4,
    textAlign: "center",
  },
  followersText: {
    fontSize: 12,
    color: "#6B7280", // oskar-grey
    textAlign: "center",
  },
  activeIndicator: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
});

export default SocialMedia;
