import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const MyAdsSection = () => {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { id: "all", label: "Toutes", count: 48 },
    { id: "active", label: "Actives", count: 6 },
    { id: "sold", label: "Vendues", count: 42 },
    { id: "drafts", label: "Brouillons", count: 2 },
  ];

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);
    console.log(`Tab selected: ${tabId}`);
  };

  const handleViewAll = () => {
    console.log("Voir toutes les annonces");
    // Navigation vers la page de toutes les annonces
  };

  return (
    <View style={styles.container}>
      {/* Header avec titre et bouton "Voir tout" */}
      <View style={styles.header}>
        <Text style={styles.title}>Mes annonces</Text>
        <TouchableOpacity onPress={handleViewAll} activeOpacity={0.7}>
          <Text style={styles.viewAllButton}>Voir tout</Text>
        </TouchableOpacity>
      </View>

      {/* Scroll horizontal des filtres */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContainer}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tabButton,
              activeTab === tab.id ? styles.activeTab : styles.inactiveTab,
            ]}
            onPress={() => handleTabPress(tab.id)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.id
                  ? styles.activeTabText
                  : styles.inactiveTabText,
              ]}
            >
              {tab.label} ({tab.count})
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    marginBottom: 24, // mb-6
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16, // mb-4
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "bold",
    color: "#1A1A1A", // text-oskar-black
  },
  viewAllButton: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#FF6B35", // text-oskar-orange
  },
  tabsContainer: {
    paddingBottom: 8, // pb-2
    gap: 12, // gap-3
  },
  tabButton: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 8, // py-2
    borderRadius: 20, // rounded-full
    // Ombre légère pour le bouton actif
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activeTab: {
    backgroundColor: "#FF6B35", // bg-oskar-orange
  },
  inactiveTab: {
    backgroundColor: "#FFFFFF", // bg-white
    borderWidth: 1,
    borderColor: "#E5E5EA", // border-gray-200
  },
  tabText: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    // whiteSpace: 'nowrap' est implicite avec Text
  },
  activeTabText: {
    color: "#FFFFFF", // text-white
  },
  inactiveTabText: {
    color: "#666666", // text-oskar-grey
  },
});

export default MyAdsSection;
