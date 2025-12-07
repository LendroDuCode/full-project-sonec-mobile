import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const ResponseTime = () => {
  const responseTimes = [
    {
      id: "whatsapp",
      icon: "whatsapp",
      name: "WhatsApp",
      time: "5 min",
      description: "En moyenne",
    },
    {
      id: "email",
      icon: "envelope",
      name: "Email",
      time: "2-4 h",
      description: "Jours ouvrables",
    },
    {
      id: "phone",
      icon: "phone",
      name: "Téléphone",
      time: "Immédiat",
      description: "Horaires d'ouverture",
    },
  ];

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <FontAwesome5 name="bolt" size={24} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>Temps de réponse moyen</Text>
        <Text style={styles.subtitle}>
          Notre équipe s'engage à vous répondre rapidement
        </Text>
      </View>

      {/* Liste des temps de réponse */}
      <View style={styles.timesList}>
        {responseTimes.map((item) => (
          <View key={item.id} style={styles.timeCard}>
            {/* Icône et nom */}
            <View style={styles.timeCardLeft}>
              <FontAwesome5 name={item.icon as any} size={22} color="#FFFFFF" />
              <Text style={styles.timeName}>{item.name}</Text>
            </View>

            {/* Temps et description */}
            <View style={styles.timeCardRight}>
              <Text style={styles.timeValue}>{item.time}</Text>
              <Text style={styles.timeDescription}>{item.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#3B82F6", // from-oskar-blue to-blue-600 (couleur de base)
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 64,
    height: 64,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    // Effet blur simulé
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    textAlign: "center",
    maxWidth: 250,
    lineHeight: 20,
  },
  timesList: {
    gap: 12,
  },
  timeCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    // Effet blur simulé
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  timeCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  timeName: {
    fontSize: 16,
    fontWeight: "500",
    color: "#FFFFFF",
  },
  timeCardRight: {
    alignItems: "flex-end",
  },
  timeValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  timeDescription: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.8)",
  },
});

export default ResponseTime;
