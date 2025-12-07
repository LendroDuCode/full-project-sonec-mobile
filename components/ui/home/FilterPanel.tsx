import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../../../constants/colors";

export default function FilterPanel({ visible }) {
  const [adType, setAdType] = useState("all");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [location, setLocation] = useState("all");
  const [state, setState] = useState("");

  if (!visible) return null;

  const categories = [
    "Toutes les catégories",
    "Électronique",
    "Mode & Chaussures",
    "Maison & Jardin",
    "Éducation & Culture",
    "Sports & Loisirs",
    "Véhicules",
    "Services Locaux",
  ];

  const locations = [
    "Toutes les zones",
    "Cocody",
    "Plateau",
    "Marcory",
    "Yopougon",
    "Abobo",
    "Adjamé",
    "Treichville",
  ];

  const states = ["Neuf", "Très bon", "Bon", "Acceptable"];

  return (
    <ScrollView
      style={styles.panel}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      {/* Type d'annonce */}
      <View style={styles.section}>
        <Text style={styles.label}>Type d'annonce</Text>
        <View style={styles.row}>
          {[
            {
              key: "all",
              label: "Tous",
              icon: "check-circle",
              color: "#16a34a",
            },
            { key: "don", label: "Dons", icon: "gift", color: "#9333ea" },
            {
              key: "exchange",
              label: "Échanges",
              icon: "exchange-alt",
              color: "#2563eb",
            },
          ].map((item) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.typeBtn,
                adType === item.key && styles.typeBtnActive,
              ]}
              onPress={() => setAdType(item.key)}
            >
              <FontAwesome5
                name={item.icon}
                size={12}
                color={adType === item.key ? "#fff" : item.color}
              />
              <Text
                style={[
                  styles.typeBtnText,
                  adType === item.key && { color: "#fff" },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.singleBtn, adType === "sale" && styles.typeBtnActive]}
          onPress={() => setAdType("sale")}
        >
          <FontAwesome5
            name="tag"
            size={12}
            color={adType === "sale" ? "#fff" : "#16a34a"}
          />
          <Text
            style={[styles.typeBtnText, adType === "sale" && { color: "#fff" }]}
          >
            Ventes
          </Text>
        </TouchableOpacity>
      </View>

      {/* Catégorie */}
      <View style={styles.section}>
        <Text style={styles.label}>Catégorie</Text>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.optionBtn,
              category === cat && styles.optionBtnActive,
            ]}
            onPress={() => setCategory(cat)}
          >
            <Text
              style={[styles.optionText, category === cat && { color: "#fff" }]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Prix */}
      <View style={styles.section}>
        <Text style={styles.label}>Prix (FCFA)</Text>
        <View style={styles.row}>
          <TextInput
            placeholder="Min"
            style={styles.input}
            keyboardType="numeric"
            value={minPrice}
            onChangeText={setMinPrice}
          />
          <TextInput
            placeholder="Max"
            style={styles.input}
            keyboardType="numeric"
            value={maxPrice}
            onChangeText={setMaxPrice}
          />
        </View>
      </View>

      {/* Localisation */}
      <View style={styles.section}>
        <Text style={styles.label}>Localisation</Text>
        {locations.map((loc) => (
          <TouchableOpacity
            key={loc}
            style={[
              styles.optionBtn,
              location === loc && styles.optionBtnActive,
            ]}
            onPress={() => setLocation(loc)}
          >
            <Text
              style={[styles.optionText, location === loc && { color: "#fff" }]}
            >
              {loc}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* État */}
      <View style={styles.section}>
        <Text style={styles.label}>État</Text>
        <View style={styles.rowWrap}>
          {states.map((st) => (
            <TouchableOpacity
              key={st}
              style={styles.stateBtn}
              onPress={() => setState(st)}
            >
              <Text style={styles.stateBtnText}>{st}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Actions */}
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.resetBtn}
          onPress={() => {
            setAdType("all");
            setCategory("all");
            setMinPrice("");
            setMaxPrice("");
            setLocation("all");
            setState("");
          }}
        >
          <Text style={styles.resetText}>Réinitialiser</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.applyBtn}
          onPress={() =>
            console.log({
              adType,
              category,
              minPrice,
              maxPrice,
              location,
              state,
            })
          }
        >
          <Text style={styles.applyText}>Appliquer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#f4f4f4",
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    color: "#111",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  typeBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: "#16a34a",
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  typeBtnActive: {
    backgroundColor: "#16a34a",
    borderColor: "#16a34a",
  },
  typeBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#16a34a",
  },
  singleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: "#16a34a",
    borderRadius: 10,
    backgroundColor: "#fff",
    marginTop: 8,
  },
  optionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 4,
  },
  optionBtnActive: {
    backgroundColor: "#16a34a",
    borderColor: "#16a34a",
  },
  optionText: {
    fontSize: 12,
    color: "#555",
  },
  input: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
  },
  stateBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 4,
  },
  stateBtnText: {
    fontSize: 12,
    color: "#555",
  },
  resetBtn: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  resetText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
  },
  applyBtn: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#16a34a",
  },
  applyText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#fff",
  },
});
