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
interface RecommendationItem {
  id: string;
  title: string;
  price: string;
  condition: "new" | "veryGood" | "good" | "used";
  conditionLabel: string;
  location: string;
  timeAgo: string;
  imageUrl: string;
  isFavorite: boolean;
  category?: string;
  discount?: string;
  originalPrice?: string;
}

interface RecommendationsProps {
  title?: string;
  seeAllText?: string;
  recommendations?: RecommendationItem[];
  onSeeAllPress?: () => void;
  onItemPress?: (item: RecommendationItem) => void;
  onFavoritePress?: (id: string, isFavorite: boolean) => void;
}

const Recommendations: React.FC<RecommendationsProps> = ({
  title = "Recommandations pour vous",
  seeAllText = "Tout voir",
  recommendations = defaultRecommendations,
  onSeeAllPress,
  onItemPress,
  onFavoritePress,
}) => {
  const [items, setItems] = useState<RecommendationItem[]>(recommendations);

  const handleFavoritePress = (id: string) => {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
    );
    setItems(updatedItems);

    const item = items.find((i) => i.id === id);
    if (item && onFavoritePress) {
      onFavoritePress(id, !item.isFavorite);
    }
  };

  const handleItemPress = (item: RecommendationItem) => {
    if (onItemPress) {
      onItemPress(item);
    }
  };

  const getConditionStyle = (condition: string) => {
    switch (condition) {
      case "new":
        return { bg: "#d1fae5", text: "#065f46", icon: "star" };
      case "veryGood":
        return { bg: "#dbeafe", text: "#1e40af", icon: "check-circle" };
      case "good":
        return { bg: "#fef3c7", text: "#92400e", icon: "thumbs-up" };
      case "used":
        return { bg: "#f3f4f6", text: "#374151", icon: "history" };
      default:
        return { bg: "#f3f4f6", text: "#374151", icon: "tag" };
    }
  };

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onSeeAllPress}>
          <Text style={styles.seeAllText}>{seeAllText}</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des recommandations */}
      <View style={styles.recommendationsList}>
        {items.map((item) => {
          const conditionStyle = getConditionStyle(item.condition);

          return (
            <TouchableOpacity
              key={item.id}
              style={styles.recommendationCard}
              onPress={() => handleItemPress(item)}
              activeOpacity={0.8}
            >
              {/* Image */}
              <View style={styles.imageContainer}>
                <Image
                  source={{ uri: item.imageUrl }}
                  style={styles.image}
                  resizeMode="cover"
                />
              </View>

              {/* Informations */}
              <View style={styles.infoContainer}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>

                {/* Prix et condition */}
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{item.price}</Text>

                  {item.originalPrice && (
                    <Text style={styles.originalPrice}>
                      {item.originalPrice}
                    </Text>
                  )}

                  {item.discount && (
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{item.discount}</Text>
                    </View>
                  )}
                </View>

                {/* Condition badge */}
                <View
                  style={[
                    styles.conditionBadge,
                    { backgroundColor: conditionStyle.bg },
                  ]}
                >
                  {conditionStyle.icon === "star" && (
                    <FontAwesome5
                      name="star"
                      size={10}
                      color={conditionStyle.text}
                    />
                  )}
                  {conditionStyle.icon === "check-circle" && (
                    <FontAwesome5
                      name="check-circle"
                      size={10}
                      color={conditionStyle.text}
                    />
                  )}
                  {conditionStyle.icon === "thumbs-up" && (
                    <FontAwesome5
                      name="thumbs-up"
                      size={10}
                      color={conditionStyle.text}
                    />
                  )}
                  {conditionStyle.icon === "history" && (
                    <FontAwesome5
                      name="history"
                      size={10}
                      color={conditionStyle.text}
                    />
                  )}
                  <Text
                    style={[
                      styles.conditionText,
                      { color: conditionStyle.text },
                    ]}
                  >
                    {item.conditionLabel}
                  </Text>
                </View>

                {/* Localisation et date */}
                <View style={styles.metaRow}>
                  <View style={styles.metaItem}>
                    <FontAwesome5
                      name="map-marker-alt"
                      size={10}
                      color={colors.textGrey}
                    />
                    <Text style={styles.metaText}>{item.location}</Text>
                  </View>

                  <Text style={styles.metaText}>{item.timeAgo}</Text>
                </View>
              </View>

              {/* Bouton favori */}
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => handleFavoritePress(item.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <FontAwesome5
                  name={item.isFavorite ? "heart" : "heart"}
                  size={20}
                  color={item.isFavorite ? "#ef4444" : colors.textGrey}
                  solid={item.isFavorite}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// Données par défaut
const defaultRecommendations: RecommendationItem[] = [
  {
    id: "1",
    title: "AirPods Pro 2ème Gen",
    price: "75.000 FCFA",
    condition: "new",
    conditionLabel: "Neuf",
    location: "Cocody",
    timeAgo: "Il y a 1h",
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/81ace6bfee-fad25738f23aad932fd4.png",
    isFavorite: false,
  },
  {
    id: "2",
    title: "Apple Watch Series 8",
    price: "180.000 FCFA",
    condition: "veryGood",
    conditionLabel: "Très bon",
    location: "Plateau",
    timeAgo: "Il y a 3h",
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/a25fbc7ee2-09bdfd78c3c0509d7cd5.png",
    isFavorite: false,
  },
  {
    id: "3",
    title: "MacBook Air M1",
    price: "450.000 FCFA",
    originalPrice: "500.000 FCFA",
    discount: "-10%",
    condition: "veryGood",
    conditionLabel: "Excellent",
    location: "Marcory",
    timeAgo: "Il y a 5h",
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
    isFavorite: true,
  },
  {
    id: "4",
    title: "Sac à dos Nike",
    price: "25.000 FCFA",
    condition: "good",
    conditionLabel: "Bon état",
    location: "Yopougon",
    timeAgo: "Il y a 1j",
    imageUrl:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3544463973-cd96431ca6789602bb5a.png",
    isFavorite: false,
  },
];

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
    backgroundColor: colors.background?.light || "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16, // mb-4
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "700",
    color: colors.textBlack || "#111827",
  },
  seeAllText: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.secondary || "#ea580c", // text-oskar-orange
  },
  recommendationsList: {
    gap: 12, // space-y-3
  },
  recommendationCard: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border || "#e5e7eb", // border-gray-200
    borderRadius: 12, // rounded-xl
    padding: 12, // p-3
    gap: 12, // gap-3
    alignItems: "center",
  },
  imageContainer: {
    width: 80, // w-20
    height: 80, // h-20
    borderRadius: 8, // rounded-lg
    overflow: "hidden",
    flexShrink: 0,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  infoContainer: {
    flex: 1,
    minWidth: 0, // min-w-0 équivalent
  },
  itemTitle: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    marginBottom: 4, // mb-1
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8, // mb-2
    flexWrap: "wrap",
  },
  price: {
    fontSize: 14, // text-sm
    fontWeight: "700",
    color: colors.secondary || "#ea580c", // text-oskar-orange
  },
  originalPrice: {
    fontSize: 12,
    color: colors.textGrey || "#6b7280",
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: "#fee2e2", // red-100
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  discountText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#dc2626", // red-600
  },
  conditionBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    marginBottom: 8,
  },
  conditionText: {
    fontSize: 12, // text-xs
    fontWeight: "600",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 12, // text-xs
    color: colors.textGrey || "#6b7280",
  },
  favoriteButton: {
    alignSelf: "flex-start",
    padding: 4,
  },
});

export default Recommendations;
