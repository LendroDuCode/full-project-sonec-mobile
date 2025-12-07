import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const DangerZoneSection = () => {
  return (
    <View style={styles.section}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <FontAwesome5 name="exclamation-triangle" size={20} color="#fff" />
          </View>

          <View>
            <Text style={styles.title}>Zone de danger</Text>
            <Text style={styles.subtitle}>
              Actions irréversibles sur votre compte
            </Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.tempDisableButton}>
            <Text style={styles.tempDisableText}>
              Désactiver temporairement le compte
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton}>
            <Text style={styles.deleteText}>
              Supprimer définitivement le compte
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default DangerZoneSection;

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  container: {
    backgroundColor: "#FEF2F2", // red-50
    borderWidth: 2,
    borderColor: "#FECACA", // red-200
    borderRadius: 20,
    padding: 24,
  },

  header: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
    alignItems: "flex-start",
  },

  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: "#EF4444", // red-500
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#B91C1C", // red-700
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    color: "#DC2626", // red-600
  },

  buttons: {
    gap: 12,
  },

  tempDisableButton: {
    width: "100%",
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#FCA5A5", // red-300
    paddingVertical: 12,
    borderRadius: 16,
  },

  tempDisableText: {
    color: "#DC2626", // red-600
    fontWeight: "600",
    textAlign: "center",
  },

  deleteButton: {
    width: "100%",
    backgroundColor: "#EF4444", // red-500
    paddingVertical: 12,
    borderRadius: 16,
  },

  deleteText: {
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
});
