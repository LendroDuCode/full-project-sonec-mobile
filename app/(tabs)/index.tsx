// app/index.tsx
import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import colors from "@/constants/colors";
import AllAdsGrid from "@/components/ui/home/AllAdsGrid";
import SellerSpotlight from "@/components/ui/home/SellerSpotlight";
import { usePathname } from "expo-router";
import Header from "@/components/layouts/Header";
import MobileMenu from "@/components/ui/home/MobileMenu";
import SearchSection from "@/components/ui/home/SearchSection";
import HeroCarousel from "@/components/ui/home/HeroCarousel";
import DonationExchangeSection from "@/components/ui/home/DonationExchangeSection";
import FilterPanel from "@/components/ui/home/FilterPanel";
import SortingBar from "@/components/ui/home/SortingBar";
import SortModal from "@/components/ui/home/SortModal";
import QuickFilters from "@/components/ui/home/QuickFilters";
import FeaturedAds from "@/components/ui/home/FeaturedAds";
import CategoryBrowse from "@/components/ui/home/CategoryBrowse";
import TrendingSearches from "@/components/ui/home/TrendingSearches";
import PublishPromoCard from "@/components/ui/home/PublishPromoCard";
import SafetyTips from "@/components/ui/home/SafetyTips";
import DownloadPrompt from "@/components/ui/home/DownloadPrompt";
import BottomNav from "@/components/layouts/BottomNav";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState("recent");

  // Utilisez usePathname pour détecter la route actuelle
  const pathname = usePathname();

  // Déterminez la route actuelle pour BottomNav
  const getCurrentRoute = () => {
    if (pathname === "/" || pathname === "/index") return "home";
    if (pathname === "/browse") return "browse";
    if (pathname === "/favorites") return "favorites";
    if (pathname === "/messages") return "messages";
    if (pathname === "/publish") return "publish";
    return "home";
  };

  const handleSortSelect = (value: string) => {
    setSelectedSort(value);
    setSortModalVisible(false);
    console.log("Tri sélectionné :", value);
  };

  return (
    <View style={styles.pageContainer}>
      {/* Affiche le Header avec menu burger SEULEMENT sur la page d'accueil */}
      {pathname === "/" || pathname === "/index" ? (
        <Header onMenuPress={() => setMenuOpen(true)} />
      ) : (
        <Header title="Marketplace" showBackButton={true} />
      )}

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Affiche le contenu de la page d'accueil SEULEMENT sur la route racine */}
      {pathname === "/" || pathname === "/index" ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        >
          <SearchSection
            onFilterPress={() => setFilterVisible(!filterVisible)}
          />
          <HeroCarousel />
          <DonationExchangeSection />
          <FilterPanel visible={filterVisible} />

          <SortingBar onSort={() => setSortModalVisible(true)} />

          <SortModal
            visible={sortModalVisible}
            onClose={() => setSortModalVisible(false)}
            onSelect={handleSortSelect}
          />

          <QuickFilters />
          <FeaturedAds />
          <AllAdsGrid />
          <CategoryBrowse />
          <TrendingSearches />
          <PublishPromoCard />
          <SafetyTips />
          <SellerSpotlight />
          <DownloadPrompt />
        </ScrollView>
      ) : (
        // Contenu pour les autres pages (sera géré par les composants de page)
        <View style={styles.content}>
          {/* Le contenu des autres pages sera rendu ici via la navigation */}
        </View>
      )}

      <BottomNav currentRoute={getCurrentRoute()} />
    </View>
  );
}

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
  },
});
