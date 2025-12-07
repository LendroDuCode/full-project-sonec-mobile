import React from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { FontAwesome5, FontAwesome } from "@expo/vector-icons";

interface Ad {
  id: string;
  title: string;
  price: string;
  oldPrice?: string;
  location: string;
  time: string;
  photos: number;
  category: string;
  condition: string;
  sellerName: string;
  sellerAvatar: string;
  verified: boolean;
  featured: boolean;
  image: string;
}

const ads: Ad[] = [
  {
    id: "1",
    title: "iPhone 14 Pro Max 256GB - État neuf avec garantie",
    price: "425.000 FCFA",
    oldPrice: "500.000",
    location: "Cocody, Abidjan",
    time: "Il y a 1h",
    photos: 5,
    category: "VENTE",
    condition: "NEUF",
    sellerName: "Kouadio Yao",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
    verified: true,
    featured: true,
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
  },
  {
    id: "2",
    title: "MacBook Pro M2 2023 - Excellent état avec accessoires",
    price: "680.000 FCFA",
    location: "Plateau, Abidjan",
    time: "Il y a 3h",
    photos: 8,
    category: "VENTE",
    condition: "TRÈS BON",
    sellerName: "Aminata K.",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
    verified: true,
    featured: true,
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
  },
];

interface FeaturedAdsProps {
  onSeeAll?: () => void;
}

export default function FeaturedAds({ onSeeAll }: FeaturedAdsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitle}>
          <FontAwesome5 name="crown" size={16} color="#16a34a" />
          <Text style={styles.title}> Annonces à la une</Text>
        </View>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>Voir tout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {ads.map((ad) => (
          <View key={ad.id} style={styles.card}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: ad.image }} style={styles.image} />
              {ad.featured && (
                <View style={styles.featuredBadge}>
                  <FontAwesome5 name="crown" size={12} color="#fff" />
                  <Text style={styles.featuredText}>À LA UNE</Text>
                </View>
              )}
              <TouchableOpacity style={styles.favoriteBtn}>
                <FontAwesome name="heart-o" size={16} color="#6b7280" />
              </TouchableOpacity>
              <View style={styles.photosBadge}>
                <FontAwesome5 name="images" size={12} color="#fff" />
                <Text style={styles.photosText}>{ad.photos} photos</Text>
              </View>
            </View>

            <View style={styles.cardContent}>
              <View style={styles.labels}>
                <Text style={styles.category}>{ad.category}</Text>
                <Text style={styles.condition}>{ad.condition}</Text>
              </View>
              <Text style={styles.adTitle} numberOfLines={2}>
                {ad.title}
              </Text>
              <View style={styles.priceContainer}>
                <Text style={styles.price}>{ad.price}</Text>
                {ad.oldPrice && (
                  <Text style={styles.oldPrice}>{ad.oldPrice}</Text>
                )}
              </View>
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <FontAwesome5
                    name="map-marker-alt"
                    size={12}
                    color="#16a34a"
                  />
                  <Text style={styles.infoText}>{ad.location}</Text>
                </View>
                <View style={styles.infoItem}>
                  <FontAwesome name="clock-o" size={12} color="#6b7280" />
                  <Text style={styles.infoText}>{ad.time}</Text>
                </View>
              </View>
              <View style={styles.sellerRow}>
                <Image
                  source={{ uri: ad.sellerAvatar }}
                  style={styles.avatar}
                />
                <Text style={styles.sellerName}>{ad.sellerName}</Text>
                {ad.verified && (
                  <View style={styles.verified}>
                    <FontAwesome5
                      name="check-circle"
                      size={12}
                      color="#16a34a"
                    />
                    <Text style={styles.verifiedText}>Vérifié</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: "#ecfdf5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 4,
    color: "#111827",
  },
  seeAll: {
    fontSize: 12,
    color: "#16a34a",
    fontWeight: "600",
  },
  card: {
    width: 280,
    borderRadius: 16,
    backgroundColor: "#fff",
    marginRight: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#bbf7d0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    height: 192,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  featuredBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#16a34a",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
  },
  featuredText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    marginLeft: 4,
  },
  favoriteBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    backgroundColor: "#fff",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photosBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  photosText: {
    color: "#fff",
    fontSize: 10,
    marginLeft: 2,
  },
  cardContent: {
    padding: 12,
  },
  labels: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 6,
  },
  category: {
    backgroundColor: "#dcfce7",
    color: "#16a34a",
    fontSize: 10,
    fontWeight: "bold",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  condition: {
    backgroundColor: "#fef3c7",
    color: "#b45309",
    fontSize: 10,
    fontWeight: "bold",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  adTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 6,
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#16a34a",
  },
  oldPrice: {
    fontSize: 12,
    color: "#6b7280",
    textDecorationLine: "line-through",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 10,
    color: "#6b7280",
    marginLeft: 2,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  sellerName: {
    fontSize: 10,
    fontWeight: "500",
    color: "#111827",
    marginLeft: 6,
  },
  verified: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
  },
  verifiedText: {
    fontSize: 10,
    fontWeight: "500",
    color: "#16a34a",
    marginLeft: 2,
  },
});
