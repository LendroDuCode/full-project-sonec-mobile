import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

export default function PublishPromoCard() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Image hero */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/5104cee034-61bbf01bed54f04fbe26.png",
            }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* Contenu texte */}
        <Text style={styles.title}>Vous avez quelque chose à partager ?</Text>
        <Text style={styles.subtitle}>
          Publiez votre annonce en quelques clics et rejoignez notre communauté
          de partage
        </Text>

        {/* Bouton principal */}
        <TouchableOpacity style={styles.publishButton}>
          <FontAwesome5 name="plus" size={16} color="#fff" />
          <Text style={styles.publishButtonText}>Publier gratuitement</Text>
        </TouchableOpacity>

        {/* Badges */}
        <View style={styles.badgesContainer}>
          <View style={styles.badge}>
            <FontAwesome5 name="check-circle" size={12} color="#16a34a" />
            <Text style={styles.badgeText}>Gratuit</Text>
          </View>
          <View style={styles.badge}>
            <FontAwesome5 name="clock" size={12} color="#6b7280" />
            <Text style={styles.badgeText}>En 2 minutes</Text>
          </View>
          <View style={styles.badge}>
            <FontAwesome5 name="shield-alt" size={12} color="#16a34a" />
            <Text style={styles.badgeText}>Sécurisé</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#dcfce7", // bg-green-50
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24, // equivalent de rounded-2xl
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5, // pour Android
  },
  imageContainer: {
    borderRadius: 16, // rounded-xl
    overflow: "hidden",
    marginBottom: 24,
    height: 224, // h-56 (56 * 4 = 224)
    width: "100%",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827", // text-oskar-black
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280", // text-oskar-grey
    marginBottom: 24,
    textAlign: "center",
    maxWidth: 280, // approx. max-w-xs
  },
  publishButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#16a34a", // bg-green-600
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 16, // rounded-xl
    width: "100%",
    shadowColor: "#16a34a",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  publishButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  badgesContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16, // gap-4
    marginTop: 16,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // gap-1.5 ≈ 6px → on utilise 4-6
  },
  badgeText: {
    fontSize: 10,
    color: "#6b7280", // text-oskar-grey
    fontWeight: "500",
  },
});
