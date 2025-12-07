import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

const windowWidth = Dimensions.get("window").width;
const CARD_MARGIN = 8;
const CARD_WIDTH = (windowWidth - CARD_MARGIN * 3) / 2; // 2 colonnes avec marge

export default function DonationExchangeCard({
  image,
  type,
  typeColor,
  title,
  price,
  location,
  time,
}) {
  return (
    <View style={[styles.card, { width: CARD_WIDTH }]}>
      {/* IMAGE */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />

        {/* BADGE */}
        <View style={[styles.badge, { backgroundColor: typeColor }]}>
          <FontAwesome5
            name={type === "don" ? "gift" : "exchange-alt"}
            size={12}
            color="#fff"
          />
          <Text style={styles.badgeText}>{type}</Text>
        </View>

        {/* HEART */}
        <TouchableOpacity style={styles.heartBtn}>
          <FontAwesome name="heart-o" size={14} color="#555" />
        </TouchableOpacity>
      </View>

      {/* CONTENT */}
      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>

        <Text style={[styles.price, { color: typeColor }]}>{price}</Text>

        <View style={styles.footerRow}>
          <View style={styles.locationRow}>
            <FontAwesome name="map-marker" size={12} color="#777" />
            <Text style={styles.metaText}>{location}</Text>
          </View>

          <Text style={styles.metaText}>{time}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: CARD_MARGIN,
  },
  imageContainer: {
    position: "relative",
    height: 140,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "bold",
  },
  heartBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  body: {
    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
    marginBottom: 5,
  },
  price: {
    fontWeight: "bold",
    marginBottom: 6,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: "#777",
  },
});
