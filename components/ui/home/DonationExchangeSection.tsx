import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import DonationExchangeCard from "./DonationExchangeCard";

export default function DonationExchangeSection() {
  const windowWidth = Dimensions.get("window").width;
  const CARD_MARGIN = 8;
  const numColumns = 2;
  const cardWidth =
    (windowWidth - 32 - (numColumns - 1) * CARD_MARGIN) / numColumns; // 16px padding de chaque côté → 32 total

  const data = [
    {
      id: 1,
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/0cc62d23fc-bbe675637c331a5b6d36.png",
      type: "don",
      typeColor: "#9333ea",
      title: "Ordinateur portable HP - Bon état",
      price: "Gratuit",
      location: "Marcory",
      time: "Il y a 2h",
    },
    {
      id: 2,
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/461be16c3e-7a0d92ab93e54aa99b95.png",
      type: "échange",
      typeColor: "#2563eb",
      title: "PlayStation 5 avec 2 manettes",
      price: "Troc",
      location: "Cocody",
      time: "Il y a 3h",
    },
    {
      id: 3,
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/414d3e7006-b23ad148c3e42f487b32.png",
      type: "don",
      typeColor: "#9333ea",
      title: "Livres universitaires Sciences Po",
      price: "Gratuit",
      location: "Treichville",
      time: "Il y a 5h",
    },
    {
      id: 4,
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/0a3812c7cb-cae93bc0afa7415761b8.png",
      type: "échange",
      typeColor: "#2563eb",
      title: "Sony WH-1000XM5 - Casque audio",
      price: "Troc",
      location: "Plateau",
      time: "Il y a 4h",
    },
  ];

  // Fonction pour grouper les éléments par ligne (pour 2 colonnes)
  const groupedData = [];
  for (let i = 0; i < data.length; i += numColumns) {
    groupedData.push(data.slice(i, i + numColumns));
  }

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Donnez une seconde vie à vos objets</Text>
      <Text style={styles.subtitle}>
        Découvrez les dons et échanges disponibles
      </Text>

      {/* Remplacement de FlatList par View + map */}
      {groupedData.map((row, rowIndex) => (
        <View
          key={rowIndex}
          style={[styles.row, { marginBottom: CARD_MARGIN }]}
        >
          {row.map((item) => (
            <View key={item.id} style={{ width: cardWidth }}>
              <DonationExchangeCard {...item} style={{ width: cardWidth }} />
            </View>
          ))}
        </View>
      ))}

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Voir tout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },
  subtitle: {
    fontSize: 13,
    color: "#777",
    marginBottom: 15,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  button: {
    marginTop: 12,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "600",
    color: "#222",
  },
});
