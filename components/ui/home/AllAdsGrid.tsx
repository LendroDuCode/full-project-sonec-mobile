import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity } from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

const adsData = [
  {
    id: "1",
    title: "Samsung Galaxy S23 Ultra 512GB",
    price: "385.000 FCFA",
    type: "vente",
    color: "#EA580C",
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/ab4e76e338-2422b5ea2d0e425a3c38.png",
    location: "yopougon",
    time: "il y a 2h",
    liked: false,
  },
  {
    id: "2",
    title: "Ordinateur portable HP - Bon état",
    price: "Gratuit",
    type: "don",
    color: "#9333EA",
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
    location: "marcory",
    time: "il y a 4h",
    liked: false,
  },
  {
    id: "3",
    title: "PlayStation 5 avec 2 manettes",
    price: "Troc",
    type: "échange",
    color: "#0284C7",
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/ab4e76e338-2422b5ea2d0e425a3c38.png",
    location: "cocody",
    time: "il y a 5h",
    liked: true,
  },
];

export default function AllAdsGrid() {
  const renderItem = ({ item }: any) => (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 14,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#E5E7EB",
        marginBottom: 12,
        width: "48%",
      }}
    >
      <View style={{ position: "relative", height: 150 }}>
        <Image
          source={{ uri: item.image }}
          style={{ width: "100%", height: "100%" }}
        />

        <TouchableOpacity
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            width: 28,
            height: 28,
            borderRadius: 50,
            backgroundColor: "#fff",
            justifyContent: "center",
            alignItems: "center",
            elevation: 4,
          }}
        >
          <Ionicons
            name={item.liked ? "heart" : "heart-outline"}
            size={16}
            color={item.liked ? "red" : "#6B7280"}
          />
        </TouchableOpacity>

        <View
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderRadius: 6,
            backgroundColor: item.color,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <FontAwesome5
            name={
              item.type === "vente"
                ? "tag"
                : item.type === "don"
                  ? "gift"
                  : "exchange-alt"
            }
            size={10}
            color="#fff"
          />
          <Text style={{ color: "#fff", fontSize: 10, fontWeight: "700" }}>
            {item.type}
          </Text>
        </View>
      </View>

      <View style={{ padding: 10 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "#111827",
            marginBottom: 4,
          }}
          numberOfLines={2}
        >
          {item.title}
        </Text>

        <Text
          style={{
            fontSize: 15,
            fontWeight: "bold",
            color: item.color,
            marginBottom: 6,
          }}
        >
          {item.price}
        </Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Ionicons name="location" size={12} color="#6B7280" />
            <Text style={{ fontSize: 12, color: "#6B7280" }}>
              {item.location}
            </Text>
          </View>

          <Text style={{ fontSize: 12, color: "#6B7280" }}>{item.time}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <FlatList
      data={adsData}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={{ justifyContent: "space-between" }}
      renderItem={renderItem}
      scrollEnabled={false}
    />
  );
}
