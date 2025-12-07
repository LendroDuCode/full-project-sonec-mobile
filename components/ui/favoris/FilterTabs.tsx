import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import colors from "@/constants/colors"; // Importez vos couleurs

// Types pour les onglets de filtre
type FilterTabType = "all" | "sales" | "donations" | "exchanges";

interface FilterTab {
  id: FilterTabType;
  label: string;
  count: number;
}

interface FilterTabsProps {
  activeTab?: FilterTabType;
  onTabChange?: (tab: FilterTabType) => void;
}

const FilterTabs: React.FC<FilterTabsProps> = ({
  activeTab = "all",
  onTabChange,
}) => {
  const tabs: FilterTab[] = [
    { id: "all", label: "Tout", count: 24 },
    { id: "sales", label: "Ventes", count: 15 },
    { id: "donations", label: "Dons", count: 5 },
    { id: "exchanges", label: "Échanges", count: 4 },
  ];

  const handleTabPress = (tabId: FilterTabType) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tabButton,
                isActive ? styles.activeTab : styles.inactiveTab,
              ]}
              onPress={() => handleTabPress(tab.id)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.tabText,
                  isActive ? styles.activeTabText : styles.inactiveTabText,
                ]}
              >
                {tab.label} ({tab.count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border || "#e5e7eb",
  },
  scrollContent: {
    gap: 8,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    minWidth: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: {
    backgroundColor: colors.primary, // Utilise la couleur verte primaire
  },
  inactiveTab: {
    backgroundColor: colors.bgLightGrey || "#f9fafb",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  activeTabText: {
    color: colors.textWhite || "#ffffff",
  },
  inactiveTabText: {
    color: colors.textGrey || "#6b7280",
  },
});

export default FilterTabs;
