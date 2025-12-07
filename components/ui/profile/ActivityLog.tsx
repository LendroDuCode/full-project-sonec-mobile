import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const ActivityLog = () => {
  const activities = [
    {
      id: 1,
      color: "#22c55e", // oskar-green
      title: "Nouvelle annonce publiée",
      description: "iPhone 13 Pro Max 256GB - Il y a 3 jours",
    },
    {
      id: 2,
      color: "#3b82f6", // oskar-blue
      title: "Message reçu",
      description: "Question sur MacBook Air - Il y a 4 jours",
    },
    {
      id: 3,
      color: "#eab308", // yellow-500
      title: "Avis reçu",
      description: "5 étoiles d'Aminata Koné - Il y a 5 jours",
    },
    {
      id: 4,
      color: "#a855f7", // purple-500
      title: "Badge obtenu",
      description: "Réponse rapide - Il y a 1 semaine",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activité récente</Text>

      {activities.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={[styles.dot, { backgroundColor: item.color }]} />

          <View style={styles.textContainer}>
            <Text style={styles.activityTitle}>{item.title}</Text>
            <Text style={styles.activityDescription}>{item.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );
};

export default ActivityLog;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a1a1a",
    marginBottom: 16,
  },

  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    gap: 12,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
  },

  textContainer: {
    flex: 1,
  },

  activityTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 3,
  },

  activityDescription: {
    fontSize: 12,
    color: "#7a7a7a",
  },
});
