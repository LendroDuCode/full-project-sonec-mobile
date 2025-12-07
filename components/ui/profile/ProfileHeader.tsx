import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const ProfileHeaderSolid = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Avatar avec bouton caméra */}
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
            }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.cameraButton}>
            <FontAwesome5 name="camera" size={16} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        {/* Nom et username */}
        <Text style={styles.name}>Kouadio Yao</Text>
        <Text style={styles.username}>@kouadio_yao</Text>

        {/* Note avec étoiles */}
        <View style={styles.ratingContainer}>
          <FontAwesome5 name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>4.8</Text>
          <Text style={styles.reviewText}>(127 avis)</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FF6B35", // Couleur orange solide
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 80,
    position: "relative",
  },
  content: {
    alignItems: "center",
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  cameraButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  username: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: 16,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  reviewText: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
  },
});

export { ProfileHeaderSolid };
