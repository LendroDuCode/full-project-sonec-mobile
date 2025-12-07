import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Switch,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface Filters {
  categories: string[];
  city: string;
  neighborhoods: string[];
  priceRange: {
    min?: number;
    max?: number;
  };
  conditions: string[];
  additionalFilters: string[];
  distance: number;
}

interface FiltersSidebarProps {
  onApplyFilters?: (filters: Filters) => void;
  onClearFilters?: () => void;
}

const FiltersSidebar: React.FC<FiltersSidebarProps> = ({
  onApplyFilters,
  onClearFilters,
}) => {
  // Initialiser l'état des filtres avec des valeurs par défaut
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    city: "",
    neighborhoods: [],
    priceRange: {},
    conditions: [],
    additionalFilters: [],
    distance: 10,
  });

  // Options pour la ville
  const cityOptions = [
    { label: "Toutes les villes", value: "" },
    { label: "Abidjan", value: "abidjan" },
    { label: "Bouaké", value: "bouake" },
    { label: "Daloa", value: "daloa" },
    { label: "Yamoussoukro", value: "yamoussoukro" },
  ];

  // Données des filtres
  const categories = [
    { name: "Électronique", count: 487 },
    { name: "Vêtements & Chaussures", count: 612 },
    { name: "Éducation & Culture", count: 198 },
    { name: "Services de proximité", count: 89 },
  ];

  const neighborhoods = ["Cocody", "Plateau", "Yopougon", "Marcory", "Abobo"];
  const conditions = ["Neuf", "Comme neuf", "Bon", "Passable"];
  const additionalFilters = [
    "Avec photos",
    "Vendeurs vérifiés",
    "Livraison possible",
    "Prix négociable",
  ];

  const priceRanges = [
    "Moins de 10,000 FCFA",
    "10,000 - 50,000 FCFA",
    "50,000 - 100,000 FCFA",
    "Plus de 100,000 FCFA",
  ];

  const handleCategoryChange = (categoryName: string) => {
    setFilters((prev) => {
      const isSelected = prev.categories.includes(categoryName);
      return {
        ...prev,
        categories: isSelected
          ? prev.categories.filter((cat) => cat !== categoryName)
          : [...prev.categories, categoryName],
      };
    });
  };

  const handleNeighborhoodChange = (neighborhood: string) => {
    setFilters((prev) => {
      const isSelected = prev.neighborhoods.includes(neighborhood);
      return {
        ...prev,
        neighborhoods: isSelected
          ? prev.neighborhoods.filter((n) => n !== neighborhood)
          : [...prev.neighborhoods, neighborhood],
      };
    });
  };

  const handleConditionChange = (condition: string) => {
    setFilters((prev) => {
      const isSelected = prev.conditions.includes(condition);
      return {
        ...prev,
        conditions: isSelected
          ? prev.conditions.filter((c) => c !== condition)
          : [...prev.conditions, condition],
      };
    });
  };

  const handleAdditionalFilterChange = (filter: string) => {
    setFilters((prev) => {
      const isSelected = prev.additionalFilters.includes(filter);
      return {
        ...prev,
        additionalFilters: isSelected
          ? prev.additionalFilters.filter((f) => f !== filter)
          : [...prev.additionalFilters, filter],
      };
    });
  };

  const handleClearAll = () => {
    setFilters({
      categories: [],
      city: "",
      neighborhoods: [],
      priceRange: {},
      conditions: [],
      additionalFilters: [],
      distance: 10,
    });

    if (onClearFilters) {
      onClearFilters();
    }
  };

  const handleApplyFilters = () => {
    if (onApplyFilters) {
      onApplyFilters(filters);
    }
  };

  const handlePriceRangeChange = (min?: number, max?: number) => {
    setFilters((prev) => ({
      ...prev,
      priceRange: { min, max },
    }));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* En-tête */}
        <View style={styles.header}>
          <Text style={styles.title}>Filtres</Text>
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearText}>Tout effacer</Text>
          </TouchableOpacity>
        </View>

        {/* Catégorie */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégorie</Text>
            <FontAwesome5
              name="chevron-down"
              size={14}
              color={colors.textGrey}
            />
          </View>

          <View style={styles.checkboxGroup}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.name}
                style={styles.checkboxItem}
                onPress={() => handleCategoryChange(category.name)}
              >
                <View style={styles.checkbox}>
                  {filters.categories.includes(category.name) && (
                    <View style={styles.checkboxChecked} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>{category.name}</Text>
                <Text style={styles.checkboxCount}>({category.count})</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.seeMoreButton}>
            <Text style={styles.seeMoreText}>Voir plus</Text>
          </TouchableOpacity>
        </View>

        {/* Lieu */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Lieu</Text>
            <FontAwesome5
              name="chevron-down"
              size={14}
              color={colors.textGrey}
            />
          </View>

          {/* Sélecteur de ville */}
          <View style={styles.dropdownContainer}>
            <View style={styles.dropdown}>
              <Text
                style={[
                  styles.dropdownText,
                  !filters.city && styles.dropdownPlaceholder,
                ]}
              >
                {filters.city
                  ? cityOptions.find((opt) => opt.value === filters.city)?.label
                  : "Toutes les villes"}
              </Text>
              <FontAwesome5
                name="chevron-down"
                size={14}
                color={colors.textGrey}
              />
            </View>
          </View>

          {/* Quartiers */}
          <Text style={styles.subtitle}>Quartiers</Text>
          <View style={styles.chipContainer}>
            {neighborhoods.map((neighborhood) => (
              <TouchableOpacity
                key={neighborhood}
                style={[
                  styles.chip,
                  filters.neighborhoods.includes(neighborhood) &&
                    styles.chipSelected,
                ]}
                onPress={() => handleNeighborhoodChange(neighborhood)}
              >
                <Text
                  style={[
                    styles.chipText,
                    filters.neighborhoods.includes(neighborhood) &&
                      styles.chipTextSelected,
                  ]}
                >
                  {neighborhood}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Distance */}
          <Text style={styles.subtitle}>Distance (km)</Text>
          <View style={styles.sliderContainer}>
            <Text style={styles.sliderValue}>{filters.distance} km</Text>
            <View style={styles.sliderTrack}>
              <View
                style={[
                  styles.sliderFill,
                  { width: `${(filters.distance / 50) * 100}%` },
                ]}
              />
              <TouchableOpacity
                style={styles.sliderThumb}
                onPressIn={() => {
                  /* Gérer le glisser ici */
                }}
              />
            </View>
            <View style={styles.sliderLabels}>
              <Text style={styles.sliderLabel}>0</Text>
              <Text style={styles.sliderLabel}>10</Text>
              <Text style={styles.sliderLabel}>50</Text>
            </View>
          </View>
        </View>

        {/* Fourchette de prix */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fourchette de prix</Text>
            <FontAwesome5
              name="chevron-down"
              size={14}
              color={colors.textGrey}
            />
          </View>

          <View style={styles.priceInputs}>
            <TextInput
              style={styles.priceInput}
              placeholder="Min"
              placeholderTextColor={colors.textGrey}
              keyboardType="numeric"
              value={filters.priceRange.min?.toString() || ""}
              onChangeText={(text) =>
                handlePriceRangeChange(
                  text ? parseInt(text, 10) : undefined,
                  filters.priceRange.max,
                )
              }
            />
            <Text style={styles.priceSeparator}>—</Text>
            <TextInput
              style={styles.priceInput}
              placeholder="Max"
              placeholderTextColor={colors.textGrey}
              keyboardType="numeric"
              value={filters.priceRange.max?.toString() || ""}
              onChangeText={(text) =>
                handlePriceRangeChange(
                  filters.priceRange.min,
                  text ? parseInt(text, 10) : undefined,
                )
              }
            />
          </View>

          <View style={styles.radioGroup}>
            {priceRanges.map((range) => (
              <TouchableOpacity
                key={range}
                style={styles.radioItem}
                onPress={() => {
                  // Implémenter la logique pour chaque plage de prix
                  console.log("Plage sélectionnée:", range);
                }}
              >
                <View style={styles.radio}>
                  <View style={styles.radioDot} />
                </View>
                <Text style={styles.radioLabel}>{range}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* État */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>État</Text>
            <FontAwesome5
              name="chevron-down"
              size={14}
              color={colors.textGrey}
            />
          </View>

          <View style={styles.checkboxGroup}>
            {conditions.map((condition) => (
              <TouchableOpacity
                key={condition}
                style={styles.checkboxItem}
                onPress={() => handleConditionChange(condition)}
              >
                <View style={styles.checkbox}>
                  {filters.conditions.includes(condition) && (
                    <View style={styles.checkboxChecked} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>{condition}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Plus de filtres */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Plus de filtres</Text>
            <FontAwesome5
              name="chevron-down"
              size={14}
              color={colors.textGrey}
            />
          </View>

          <View style={styles.checkboxGroup}>
            {additionalFilters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={styles.checkboxItem}
                onPress={() => handleAdditionalFilterChange(filter)}
              >
                <View style={styles.checkbox}>
                  {filters.additionalFilters.includes(filter) && (
                    <View style={styles.checkboxChecked} />
                  )}
                </View>
                <Text style={styles.checkboxLabel}>{filter}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bouton appliquer */}
        <TouchableOpacity
          style={styles.applyButton}
          onPress={handleApplyFilters}
        >
          <Text style={styles.applyButtonText}>Appliquer les filtres</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.textBlack,
  },
  clearText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.secondary,
  },
  section: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textBlack,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textGrey,
    marginBottom: 12,
  },
  checkboxGroup: {
    gap: 12,
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checkboxChecked: {
    width: 12,
    height: 12,
    borderRadius: 2,
    backgroundColor: colors.primary,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textGrey,
  },
  checkboxCount: {
    fontSize: 14,
    color: colors.textGrey,
    marginLeft: 8,
  },
  seeMoreButton: {
    marginTop: 12,
  },
  seeMoreText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.secondary,
  },
  dropdownContainer: {
    marginBottom: 16,
  },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    backgroundColor: colors.white,
  },
  dropdownText: {
    fontSize: 16,
    color: colors.textBlack,
  },
  dropdownPlaceholder: {
    color: colors.textGrey,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.bgLightGrey,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    fontSize: 14,
    color: colors.textGrey,
  },
  chipTextSelected: {
    color: colors.white,
    fontWeight: "600",
  },
  sliderContainer: {
    marginTop: 8,
  },
  sliderValue: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textBlack,
    marginBottom: 12,
  },
  sliderTrack: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    position: "relative",
  },
  sliderFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  sliderThumb: {
    position: "absolute",
    top: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.primary,
    borderWidth: 3,
    borderColor: colors.white,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  sliderLabel: {
    fontSize: 12,
    color: colors.textGrey,
  },
  priceInputs: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  priceInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.textBlack,
  },
  priceSeparator: {
    fontSize: 16,
    color: colors.textGrey,
  },
  radioGroup: {
    gap: 12,
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  radioLabel: {
    fontSize: 14,
    color: colors.textGrey,
  },
  applyButton: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
  },
});

export default FiltersSidebar;
