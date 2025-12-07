import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface Filter {
  label: string;
  icon: string;
  bgColor: string;
  textColor: string;
}

const filters: Filter[] = [
  { label: "Populaires", icon: "fire", bgColor: "#16a34a", textColor: "#fff" },
  { label: "Gratuit", icon: "gift", bgColor: "#f3e8ff", textColor: "#9333ea" },
  {
    label: "Échangeable",
    icon: "exchange-alt",
    bgColor: "#dbeafe",
    textColor: "#2563eb",
  },
  { label: "Urgent", icon: "bolt", bgColor: "#dcfce7", textColor: "#16a34a" },
  { label: "Nouveaux", icon: "star", bgColor: "#f3f4f6", textColor: "#6b7280" },
];

interface QuickFiltersProps {
  onSelect?: (label: string) => void;
}

export default function QuickFilters({ onSelect }: QuickFiltersProps) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.label}
            style={[styles.button, { backgroundColor: filter.bgColor }]}
            onPress={() => onSelect && onSelect(filter.label)}
          >
            <FontAwesome5
              name={filter.icon as any}
              size={12}
              color={filter.textColor}
              style={{ marginRight: 4 }}
            />
            <Text style={[styles.text, { color: filter.textColor }]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
    marginRight: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
  },
});
