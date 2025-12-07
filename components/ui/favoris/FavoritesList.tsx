import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
type AdType = "sale" | "donation" | "exchange";
type ConditionType = "new" | "veryGood" | "good";

interface FavoriteItem {
  id: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  type: AdType;
  typeLabel: string;
  condition: ConditionType;
  conditionLabel: string;
  location: string;
  timeAgo: string;
  sellerName: string;
  sellerAvatar: string;
  sellerRating: number;
  sellerReviews: number;
  imagesCount: number;
  imageUrl: string;
  isFavorite: boolean;
}

interface FavoriteCardProps {
  item: FavoriteItem;
  onFavoritePress: (id: string) => void;
  onSharePress: (id: string) => void;
  onContactPress: (id: string) => void;
}

interface FavoritesListProps {
  items?: FavoriteItem[];
  onFavoriteToggle?: (id: string) => void;
  onShare?: (id: string) => void;
  onContact?: (id: string) => void;
  onPropose?: (id: string) => void;
  onInterest?: (id: string) => void;
}

// Composant Carte de favori individuelle
const FavoriteCard: React.FC<FavoriteCardProps> = ({
  item,
  onFavoritePress,
  onSharePress,
  onContactPress,
}) => {
  const getTypeColor = (type: AdType) => {
    switch (type) {
      case "sale":
        return colors.primary; // Vert pour vente
      case "donation":
        return "#8b5cf6"; // Violet pour don
      case "exchange":
        return "#3b82f6"; // Bleu pour échange
      default:
        return colors.primary;
    }
  };

  const getConditionColor = (condition: ConditionType) => {
    switch (condition) {
      case "new":
        return { bg: "#d1fae5", text: "#065f46" }; // Vert
      case "veryGood":
        return { bg: "#dbeafe", text: "#1e40af" }; // Bleu
      case "good":
        return { bg: "#dbeafe", text: "#1e40af" }; // Bleu (même que veryGood)
      default:
        return { bg: "#f3f4f6", text: "#374151" };
    }
  };

  const getButtonText = (type: AdType) => {
    switch (type) {
      case "sale":
        return "Contacter";
      case "donation":
        return "Intéressé";
      case "exchange":
        return "Proposer";
      default:
        return "Contacter";
    }
  };

  const conditionColors = getConditionColor(item.condition);

  return (
    <View style={styles.card}>
      {/* Section Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Badge type */}
        <View
          style={[
            styles.typeBadge,
            { backgroundColor: getTypeColor(item.type) },
          ]}
        >
          <FontAwesome5
            name={
              item.type === "donation"
                ? "gift"
                : item.type === "exchange"
                  ? "exchange-alt"
                  : "tag"
            }
            size={10}
            color="#fff"
          />
          <Text style={styles.typeBadgeText}>{item.typeLabel}</Text>
        </View>

        {/* Compteur d'images */}
        <View style={styles.imagesCountBadge}>
          <FontAwesome5 name="images" size={10} color="#fff" />
          <Text style={styles.imagesCountText}>{item.imagesCount}</Text>
        </View>

        {/* Boutons d'action (coeur et partage) */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onFavoritePress(item.id)}
          >
            <FontAwesome5
              name="heart"
              size={16}
              color={item.isFavorite ? "#ef4444" : colors.textGrey}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onSharePress(item.id)}
          >
            <FontAwesome5 name="share-alt" size={16} color={colors.textGrey} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Section Contenu */}
      <View style={styles.content}>
        {/* Titre et condition */}
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <View
            style={[
              styles.conditionBadge,
              { backgroundColor: conditionColors.bg },
            ]}
          >
            <FontAwesome5
              name={
                item.condition === "new"
                  ? "circle"
                  : item.condition === "veryGood"
                    ? "check-circle"
                    : "thumbs-up"
              }
              size={10}
              color={conditionColors.text}
            />
            <Text
              style={[styles.conditionText, { color: conditionColors.text }]}
            >
              {item.conditionLabel}
            </Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        {/* Prix */}
        <View style={styles.priceRow}>
          <Text
            style={[
              styles.price,
              item.type === "donation" && styles.donationPrice,
              item.type === "exchange" && styles.exchangePrice,
            ]}
          >
            {item.price}
          </Text>

          {item.originalPrice && (
            <Text style={styles.originalPrice}>{item.originalPrice}</Text>
          )}

          {item.discount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{item.discount}</Text>
            </View>
          )}
        </View>

        {/* Localisation et date */}
        <View style={styles.locationRow}>
          <View style={styles.locationItem}>
            <FontAwesome5
              name="map-marker-alt"
              size={12}
              color={colors.textGrey}
            />
            <Text style={styles.locationText}>{item.location}</Text>
          </View>

          <View style={styles.locationItem}>
            <FontAwesome5 name="clock" size={12} color={colors.textGrey} />
            <Text style={styles.locationText}>{item.timeAgo}</Text>
          </View>
        </View>

        {/* Séparateur */}
        <View style={styles.separator} />

        {/* Vendeur/Demandeur */}
        <View style={styles.sellerRow}>
          <Image
            source={{ uri: item.sellerAvatar }}
            style={styles.sellerAvatar}
          />

          <View style={styles.sellerInfo}>
            <Text style={styles.sellerName}>{item.sellerName}</Text>
            <View style={styles.ratingRow}>
              <FontAwesome5 name="star" size={12} color="#f59e0b" />
              <Text style={styles.ratingText}>
                {item.sellerRating} ({item.sellerReviews} avis)
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.contactButton,
              { backgroundColor: getTypeColor(item.type) },
            ]}
            onPress={() => onContactPress(item.id)}
          >
            <Text style={styles.contactButtonText}>
              {getButtonText(item.type)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// Composant Liste de favoris principale
const FavoritesList: React.FC<FavoritesListProps> = ({
  items = defaultFavorites,
  onFavoriteToggle,
  onShare,
  onContact,
  onPropose,
  onInterest,
}) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(items);

  const handleFavoritePress = (id: string) => {
    const updatedFavorites = favorites.map((item) =>
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
    );
    setFavorites(updatedFavorites);

    if (onFavoriteToggle) {
      onFavoriteToggle(id);
    }
  };

  const handleSharePress = (id: string) => {
    if (onShare) {
      onShare(id);
    }
  };

  const handleActionPress = (id: string, type: AdType) => {
    const item = favorites.find((fav) => fav.id === id);
    if (!item) return;

    switch (type) {
      case "sale":
        if (onContact) onContact(id);
        break;
      case "donation":
        if (onInterest) onInterest(id);
        break;
      case "exchange":
        if (onPropose) onPropose(id);
        break;
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {favorites.map((item) => (
        <FavoriteCard
          key={item.id}
          item={item}
          onFavoritePress={() => handleFavoritePress(item.id)}
          onSharePress={() => handleSharePress(item.id)}
          onContactPress={() => handleActionPress(item.id, item.type)}
        />
      ))}
    </ScrollView>
  );
};

// Données par défaut
const defaultFavorites: FavoriteItem[] = [
  {
    id: "1",
    title: "Samsung Galaxy S23 Ultra",
    description:
      "Smartphone dernière génération, 256GB, couleur noir. Jamais utilisé, encore sous garantie constructeur.",
    price: "425.000 FCFA",
    originalPrice: "500.000",
    discount: "-15%",
    type: "sale",
    typeLabel: "Vente",
    condition: "new",
    conditionLabel: "Neuf",
    location: "Cocody, Abidjan",
    timeAgo: "Il y a 2h",
    sellerName: "Kouassi Jean",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg",
    sellerRating: 4.8,
    sellerReviews: 127,
    imagesCount: 4,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/ab4e76e338-2422b5ea2d0e425a3c38.png",
    isFavorite: true,
  },
  {
    id: "2",
    title: 'MacBook Pro M2 16"',
    description:
      "MacBook Pro 2023, 16GB RAM, 512GB SSD. Excellent état, utilisé 6 mois. Avec chargeur et housse.",
    price: "850.000 FCFA",
    type: "sale",
    typeLabel: "Vente",
    condition: "veryGood",
    conditionLabel: "Très bon",
    location: "Plateau, Abidjan",
    timeAgo: "Il y a 5h",
    sellerName: "Aya Traoré",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg",
    sellerRating: 4.9,
    sellerReviews: 89,
    imagesCount: 6,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
    isFavorite: true,
  },
  {
    id: "3",
    title: "Lot de vêtements femme",
    description:
      "Lot de 15 vêtements femme taille M, robes, chemises, pantalons. Bon état général, propres et repassés.",
    price: "Gratuit",
    type: "donation",
    typeLabel: "Don",
    condition: "good",
    conditionLabel: "Bon",
    location: "Marcory, Abidjan",
    timeAgo: "Il y a 1j",
    sellerName: "Fatou Diallo",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
    sellerRating: 5.0,
    sellerReviews: 45,
    imagesCount: 3,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/05bfd64ebd-2629614b97be089dafa1.png",
    isFavorite: true,
  },
  {
    id: "4",
    title: "Canapé 3 places moderne",
    description:
      "Canapé 3 places en tissu gris, très confortable. Recherche table basse ou meuble TV en échange.",
    price: "Troc",
    type: "exchange",
    typeLabel: "Échange",
    condition: "veryGood",
    conditionLabel: "Très bon",
    location: "Yopougon, Abidjan",
    timeAgo: "Il y a 2j",
    sellerName: "Ibrahim Koné",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-8.jpg",
    sellerRating: 4.7,
    sellerReviews: 62,
    imagesCount: 5,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3544463973-cd96431ca6789602bb5a.png",
    isFavorite: true,
  },
  {
    id: "5",
    title: "Vélo VTT 21 vitesses",
    description:
      "VTT adulte 21 vitesses, roues 26 pouces. Quelques traces d'usure mais fonctionne parfaitement.",
    price: "45.000 FCFA",
    originalPrice: "60.000",
    type: "sale",
    typeLabel: "Vente",
    condition: "good",
    conditionLabel: "Bon",
    location: "Abobo, Abidjan",
    timeAgo: "Il y a 3j",
    sellerName: "Mamadou Soro",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-4.jpg",
    sellerRating: 4.6,
    sellerReviews: 34,
    imagesCount: 7,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/95013e0a67-aa186bd59e7d853be78a.png",
    isFavorite: true,
  },
  {
    id: "6",
    title: "Collection de romans africains",
    description:
      "20 romans d'auteurs africains, classiques et contemporains. Parfait état, pour passionnés de littérature.",
    price: "Gratuit",
    type: "donation",
    typeLabel: "Don",
    condition: "veryGood",
    conditionLabel: "Très bon",
    location: "Treichville, Abidjan",
    timeAgo: "Il y a 4j",
    sellerName: "Adjoua N'Guessan",
    sellerAvatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-7.jpg",
    sellerRating: 4.9,
    sellerReviews: 78,
    imagesCount: 2,
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/5613a6089c-61159c864f6fd16695d3.png",
    isFavorite: true,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background?.light || "#f5f5f5",
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16, // rounded-2xl
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.border || "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  imageContainer: {
    height: 192, // h-48 (48 * 4 = 192)
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  typeBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  typeBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  imagesCountBadge: {
    position: "absolute",
    bottom: 12,
    left: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    borderRadius: 9999,
  },
  imagesCountText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
  actionButtons: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    backgroundColor: colors.white,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 16,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.textBlack || "#111827",
    flex: 1,
    marginRight: 8,
  },
  conditionBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  conditionText: {
    fontSize: 12,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: colors.textGrey || "#6b7280",
    lineHeight: 20,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.secondary || "#ea580c",
  },
  donationPrice: {
    color: "#8b5cf6",
  },
  exchangePrice: {
    color: "#3b82f6",
  },
  originalPrice: {
    fontSize: 12,
    color: colors.textGrey || "#6b7280",
    textDecorationLine: "line-through",
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: "#fee2e2",
    borderRadius: 4,
  },
  discountText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#dc2626",
  },
  locationRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  locationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: colors.textGrey || "#6b7280",
  },
  separator: {
    height: 1,
    backgroundColor: colors.border || "#e5e7eb",
    marginBottom: 12,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  sellerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  sellerInfo: {
    flex: 1,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    marginBottom: 2,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: colors.textGrey || "#6b7280",
  },
  contactButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
});

export default FavoritesList;
