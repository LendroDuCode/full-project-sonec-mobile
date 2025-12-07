// app/favorites.tsx
import BottomNav from "@/components/layouts/BottomNav";
import Header from "@/components/layouts/Header";
import EmptyState from "@/components/ui/favoris/EmptyState";
import FavoritesList from "@/components/ui/favoris/FavoritesList";
import FiltersSidebar from "@/components/ui/favoris/FiltersSidebar";
import FilterTabs from "@/components/ui/favoris/FilterTabs";
import FavoritesHeader from "@/components/ui/favoris/PageHeader.js";
import RecentAlerts from "@/components/ui/favoris/RecentAlerts";
import Recommendations from "@/components/ui/favoris/Recommendations";
import SavedSearches from "@/components/ui/favoris/SavedSearches";
import SortAndView from "@/components/ui/favoris/SortAndView";
import StatsOverview from "@/components/ui/favoris/StatsOverview";
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function FavoritesPage() {
  return (
    <View style={styles.container}>
      <Header title="Favoris" showBackButton={true} />
      <ScrollView style={styles.content}>
        <FavoritesHeader />
        <FilterTabs />
        <SortAndView />
        <FavoritesList />
        <StatsOverview />
        <RecentAlerts />
        <SavedSearches />
        <Recommendations />
        <FiltersSidebar />
        <EmptyState />
      </ScrollView>
      <BottomNav currentRoute="favorites" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#666",
  },
});
