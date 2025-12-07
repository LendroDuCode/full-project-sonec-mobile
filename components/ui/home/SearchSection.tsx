import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome, FontAwesome5 } from "@expo/vector-icons";

export default function SearchSection() {
  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        {/* Icône recherche */}
        <FontAwesome
          name="search"
          size={18}
          color="#7A7A7A"
          style={styles.searchIcon}
        />

        {/* Champ texte */}
        <TextInput
          placeholder="Rechercher des produits..."
          style={styles.input}
        />

        {/* Bouton filtre */}
        <TouchableOpacity style={styles.filterBtn}>
          <FontAwesome5 name="sliders-h" size={16} color="#ffffff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginTop: 70, // Pour laisser la place au Header fixe
    zIndex: 40,
  },
  inputWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  input: {
    width: "100%",
    paddingVertical: 12,
    paddingLeft: 45,
    paddingRight: 45,
    backgroundColor: "#f3f3f3",
    borderRadius: 12,
    fontSize: 14,
  },
  searchIcon: {
    position: "absolute",
    left: 12,
    top: "50%",
    marginTop: -9,
  },
  filterBtn: {
    position: "absolute",
    right: 10,
    top: "50%",
    marginTop: -16,
    width: 32,
    height: 32,
    backgroundColor: "#16a34a",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
