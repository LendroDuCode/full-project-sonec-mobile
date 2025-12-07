import React from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface SortModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (value: string) => void;
}

export default function SortModal({
  visible,
  onClose,
  onSelect,
}: SortModalProps) {
  const options = [
    { label: "Plus récentes", value: "recent" },
    { label: "Prix croissant", value: "priceAsc" },
    { label: "Prix décroissant", value: "priceDesc" },
    { label: "Plus populaires", value: "popular" },
    { label: "Distance", value: "distance" },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Trier par</Text>
            <TouchableOpacity onPress={onClose}>
              <FontAwesome5 name="times" size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Options */}
          <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
            {options.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={styles.optionBtn}
                onPress={() => onSelect(option.value)}
              >
                <Text style={styles.optionText}>{option.label}</Text>
                <FontAwesome5 name="check-circle" size={16} color="#16a34a" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
  optionBtn: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderWidth: 2,
    borderColor: "#e5e7eb",
    borderRadius: 16,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
});
