import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const reviews = [
  {
    id: 1,
    name: "Aminata Koné",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
    rating: 5,
    time: "Il y a 2 jours",
    text: "Vendeur très professionnel et réactif. L'iPhone était en parfait état comme décrit. Je recommande vivement !",
    type: "Achat",
    product: "iPhone 13 Pro Max",
    icon: "shopping-bag",
    iconColor: "#f97316",
  },
  {
    id: 2,
    name: "Kofi Mensah",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg",
    rating: 4,
    time: "Il y a 5 jours",
    text: "Bonne transaction. Le produit correspond à la description. Livraison rapide.",
    type: "Achat",
    product: "Samsung Galaxy Watch",
    icon: "shopping-bag",
    iconColor: "#f97316",
  },
  {
    id: 3,
    name: "Fatou Diallo",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg",
    rating: 5,
    time: "Il y a 1 semaine",
    text: "Excellente expérience ! Communication claire et produit impeccable. Merci beaucoup.",
    type: "Échange",
    product: "Livres de cuisine",
    icon: "exchange-alt",
    iconColor: "#3b82f6",
  },
];

const ReviewsSection = () => {
  return (
    <View style={styles.section}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Avis récents</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>Voir tous</Text>
        </TouchableOpacity>
      </View>

      {/* LISTE DES AVIS */}
      <View style={{ gap: 12 }}>
        {reviews.map((item) => (
          <ReviewCard key={item.id} review={item} />
        ))}
      </View>
    </View>
  );
};

const ReviewCard = ({ review }: any) => (
  <View style={styles.card}>
    {/* TOP */}
    <View style={styles.row}>
      <Image source={{ uri: review.avatar }} style={styles.avatar} />

      <View style={{ flex: 1 }}>
        <View style={styles.rowBetween}>
          <Text style={styles.name}>{review.name}</Text>

          {/* STARS */}
          <View style={styles.starsRow}>
            {Array.from({ length: 5 }).map((_, i) => (
              <FontAwesome5
                key={i}
                name="star"
                size={10}
                color={i < review.rating ? "#facc15" : "#d1d5db"}
              />
            ))}
          </View>
        </View>

        <Text style={styles.time}>{review.time}</Text>

        <Text style={styles.text}>{review.text}</Text>
      </View>
    </View>

    {/* BOTTOM TAG */}
    <View style={styles.tag}>
      <FontAwesome5 name={review.icon} size={12} color={review.iconColor} />
      <Text style={styles.tagText}>
        {review.type}: {review.product}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  seeAll: {
    color: "#f97316",
    fontWeight: "600",
    fontSize: 14,
  },

  /** CARTE */
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 999,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontWeight: "600",
    fontSize: 14,
    color: "#1f2937",
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },
  time: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    color: "#1f2937",
  },

  /** TAG */
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f3f4f6",
    padding: 8,
    borderRadius: 10,
  },
  tagText: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default ReviewsSection;
