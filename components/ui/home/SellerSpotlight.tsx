import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

// Données des vendeurs
const sellers = [
  {
    id: 1,
    name: "Kouadio Yao",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
    rating: 4.9,
    sales: 142,
    description:
      "Spécialisé en électronique et gadgets tech. Livraison rapide et produits authentiques garantis.",
    satisfaction: "98%",
    responseTime: "24h",
    memberSince: "2 ans",
    isFollowing: false,
    verified: true,
  },
  {
    id: 2,
    name: "Aminata Koné",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
    rating: 4.8,
    sales: 89,
    description:
      "Passionnée de mode et accessoires. Collection soigneusement sélectionnée de vêtements et chaussures.",
    satisfaction: "95%",
    responseTime: "12h",
    memberSince: "1 an",
    isFollowing: true,
    verified: true,
  },
];

export default function SellerSpotlight() {
  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>Vendeurs vérifiés</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>Voir tous</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des vendeurs */}
      <View style={styles.sellersList}>
        {sellers.map((seller) => (
          <View key={seller.id} style={styles.sellerCard}>
            {/* En-tête du vendeur */}
            <View style={styles.sellerHeader}>
              <Image
                source={{ uri: seller.avatar }}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.sellerInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.sellerName}>{seller.name}</Text>
                  {seller.verified && (
                    <FontAwesome5
                      name="check-circle"
                      size={14}
                      color="#10b981" // green-500
                    />
                  )}
                </View>
                <View style={styles.statsRow}>
                  <View style={styles.ratingContainer}>
                    {/* CORRECTION ICI : Suppression de l'espace problématique */}
                    <FontAwesome5 name="star" size={12} color="#f59e0b" />
                    <Text style={styles.ratingText}>{seller.rating}</Text>
                  </View>
                  <Text style={styles.salesText}>{seller.sales} ventes</Text>
                </View>
              </View>

              {/* Bouton Suivre */}
              <TouchableOpacity
                style={[
                  styles.followButton,
                  seller.isFollowing && styles.followingButton,
                ]}
              >
                <Text
                  style={[
                    styles.followButtonText,
                    seller.isFollowing && styles.followingButtonText,
                  ]}
                >
                  Suivre
                </Text>
              </TouchableOpacity>
            </View>

            {/* Description */}
            <Text style={styles.description}>{seller.description}</Text>

            {/* Statistiques */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{seller.satisfaction}</Text>
                <Text style={styles.statLabel}>Satisfait</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{seller.responseTime}</Text>
                <Text style={styles.statLabel}>Réponse</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{seller.memberSince}</Text>
                <Text style={styles.statLabel}>Membre</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827", // text-oskar-black
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ea580c", // text-oskar-orange
  },
  sellersList: {
    gap: 12, // space-y-3
  },
  sellerCard: {
    backgroundColor: "#fff",
    borderRadius: 16, // rounded-xl
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb", // border-gray-200
  },
  sellerHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 56, // w-14 (14 * 4 = 56)
    height: 56,
    borderRadius: 28,
  },
  sellerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // Ceci fournit déjà un espace entre l'icône et le texte
  },
  ratingText: {
    fontSize: 12,
    color: "#6b7280", // text-oskar-grey
    fontWeight: "500",
  },
  salesText: {
    fontSize: 12,
    color: "#6b7280",
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    backgroundColor: "#16a34a", // green-600
    borderRadius: 8, // rounded-lg
  },
  followingButton: {
    backgroundColor: "#f9fafb", // bg-oskar-light-grey
  },
  followButtonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#fff",
  },
  followingButtonText: {
    color: "#6b7280", // text-oskar-grey
  },
  description: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  statItem: {
    flex: 1,
    backgroundColor: "#f9fafb", // bg-oskar-light-grey
    borderRadius: 8, // rounded-lg
    paddingVertical: 8,
    alignItems: "center",
  },
  statValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
  },
  statLabel: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
});
