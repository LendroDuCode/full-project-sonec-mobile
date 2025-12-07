import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
type SortOption = "recent" | "priceAsc" | "priceDesc" | "popular";
type ViewMode = "grid" | "list";

interface SortAndViewProps {
  selectedSort?: SortOption;
  onSortChange?: (sort: SortOption) => void;
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
}

const SortAndView: React.FC<SortAndViewProps> = ({
  selectedSort = "recent",
  onSortChange,
  viewMode = "grid",
  onViewModeChange,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  // Options de tri
  const sortOptions: Array<{ id: SortOption; label: string }> = [
    { id: "recent", label: "Plus récent" },
    { id: "priceAsc", label: "Prix croissant" },
    { id: "priceDesc", label: "Prix décroissant" },
    { id: "popular", label: "Plus populaire" },
  ];

  // Texte affiché pour l'option sélectionnée
  const getSelectedSortLabel = () => {
    const selected = sortOptions.find((option) => option.id === selectedSort);
    return selected?.label || "Plus récent";
  };

  const handleSortSelect = (sortId: SortOption) => {
    if (onSortChange) {
      onSortChange(sortId);
    }
    setModalVisible(false);
  };

  const handleViewModeToggle = (mode: ViewMode) => {
    if (onViewModeChange) {
      onViewModeChange(mode);
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Tri */}
      <TouchableOpacity
        style={styles.sortContainer}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <FontAwesome5
          name="sort-amount-down"
          size={16}
          color={colors.textGrey || colors.gray[500]}
        />
        <Text style={styles.sortText}>{getSelectedSortLabel()}</Text>
        <FontAwesome5
          name="chevron-down"
          size={12}
          color={colors.textGrey || colors.gray[500]}
          style={styles.chevron}
        />
      </TouchableOpacity>

      {/* Section Vue */}
      <View style={styles.viewContainer}>
        <TouchableOpacity
          style={[
            styles.viewButton,
            viewMode === "grid"
              ? styles.activeViewButton
              : styles.inactiveViewButton,
          ]}
          onPress={() => handleViewModeToggle("grid")}
          activeOpacity={0.7}
        >
          <FontAwesome5
            name="th"
            size={14}
            color={viewMode === "grid" ? colors.white : colors.textGrey}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.viewButton,
            viewMode === "list"
              ? styles.activeViewButton
              : styles.inactiveViewButton,
          ]}
          onPress={() => handleViewModeToggle("list")}
          activeOpacity={0.7}
        >
          <FontAwesome5
            name="list"
            size={14}
            color={viewMode === "list" ? colors.white : colors.textGrey}
          />
        </TouchableOpacity>
      </View>

      {/* Modal pour les options de tri */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Trier par</Text>

            <FlatList
              data={sortOptions}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.sortOption,
                    selectedSort === item.id && styles.selectedSortOption,
                  ]}
                  onPress={() => handleSortSelect(item.id)}
                >
                  <Text
                    style={[
                      styles.sortOptionText,
                      selectedSort === item.id && styles.selectedSortOptionText,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {selectedSort === item.id && (
                    <FontAwesome5
                      name="check"
                      size={16}
                      color={colors.primary}
                      style={styles.checkIcon}
                    />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16, // px-4
    paddingVertical: 16, // py-4
    backgroundColor: colors.white,
  },
  sortContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sortText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textBlack || colors.gray[900],
  },
  chevron: {
    marginLeft: 4,
  },
  viewContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  viewButton: {
    width: 36, // w-9 (9 * 4 = 36)
    height: 36, // h-9
    borderRadius: 8, // rounded-lg
    alignItems: "center",
    justifyContent: "center",
  },
  activeViewButton: {
    backgroundColor: colors.primary, // bg-oskar-green
  },
  inactiveViewButton: {
    backgroundColor: colors.bgLightGrey || colors.gray[100], // bg-oskar-light-grey
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    maxHeight: "50%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.textBlack,
    marginBottom: 20,
    textAlign: "center",
  },
  sortOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  selectedSortOption: {
    backgroundColor: colors.bgLightGrey,
    borderRadius: 8,
  },
  sortOptionText: {
    fontSize: 16,
    color: colors.textBlack,
  },
  selectedSortOptionText: {
    color: colors.primary,
    fontWeight: "600",
  },
  separator: {
    height: 1,
    backgroundColor: colors.border || colors.gray[200],
  },
  checkIcon: {
    marginRight: 8,
  },
});

export default SortAndView;
