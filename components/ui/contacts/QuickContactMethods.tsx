import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const QuickContactMethods = () => {
  const contactMethods = [
    {
      id: "whatsapp",
      icon: "whatsapp" as const,
      title: "WhatsApp",
      description: "Réponse en quelques minutes",
      details: "",
      color: "#25D366", // Vert WhatsApp
      bgColor: "#DCFFF0", // Vert clair
      url: "https://wa.me/2250123456789",
    },
    {
      id: "phone",
      icon: "phone-alt" as const,
      title: "Téléphone",
      description: "+225 01 23 45 67 89",
      details: "",
      color: "#3B82F6", // Bleu
      bgColor: "#EFF6FF", // Bleu clair
      url: "tel:+2250123456789",
    },
    {
      id: "email",
      icon: "envelope" as const,
      title: "Email",
      description: "support@oskar.ci",
      details: "",
      color: "#EA580C", // Orange
      bgColor: "#FFF7ED", // Orange clair
      url: "mailto:support@oskar.ci",
    },
  ];

  const handlePress = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error("Erreur lors de l'ouverture du lien:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Moyens de contact rapides</Text>

      <View style={styles.methodsContainer}>
        {contactMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={styles.methodCard}
            onPress={() => handlePress(method.url)}
            activeOpacity={0.8}
          >
            {/* Icône avec fond coloré */}
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: method.bgColor },
              ]}
            >
              <FontAwesome5 name={method.icon} size={24} color={method.color} />
            </View>

            {/* Texte */}
            <View style={styles.textContainer}>
              <Text style={styles.methodTitle}>{method.title}</Text>
              <Text style={styles.methodDescription}>{method.description}</Text>
            </View>

            {/* Chevron */}
            <FontAwesome5 name="chevron-right" size={16} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#F9FAFB", // Fond gris clair
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 16,
  },
  methodsContainer: {
    gap: 12,
  },
  methodCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#E5E7EB", // gray-200
    borderRadius: 12,
    padding: 16,
    // Ombre pour un effet d'élévation
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
    marginBottom: 4,
  },
  methodDescription: {
    fontSize: 14,
    color: "#6B7280", // oskar-grey
  },
});

export default QuickContactMethods;
