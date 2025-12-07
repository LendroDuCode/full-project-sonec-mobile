import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface EmptyStateProps {
  title?: string;
  description?: string;
  buttonText?: string;
  icon?: string;
  iconSize?: number;
  showIcon?: boolean;
  showButton?: boolean;
  onButtonPress?: () => void;
  variant?: "favorites" | "search" | "messages" | "purchases";
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = "Aucun favori pour le moment",
  description = "Commencez à sauvegarder vos annonces préférées pour y accéder facilement",
  buttonText = "Découvrir les annonces",
  icon = "heart",
  iconSize = 48,
  showIcon = true,
  showButton = true,
  onButtonPress,
  variant = "favorites",
}) => {
  const getVariantConfig = () => {
    switch (variant) {
      case "search":
        return {
          icon: "search",
          title: "Aucun résultat trouvé",
          description: "Aucune annonce ne correspond à votre recherche",
          buttonText: "Modifier la recherche",
          iconColor: colors.textGrey,
          bgColor: colors.bgLightGrey,
        };
      case "messages":
        return {
          icon: "comment",
          title: "Aucun message",
          description: "Vous n'avez pas encore de conversations",
          buttonText: "Parcourir les annonces",
          iconColor: colors.textGrey,
          bgColor: colors.bgLightGrey,
        };
      case "purchases":
        return {
          icon: "shopping-bag",
          title: "Aucun achat",
          description: "Vous n'avez pas encore effectué d'achat",
          buttonText: "Voir les annonces",
          iconColor: colors.textGrey,
          bgColor: colors.bgLightGrey,
        };
      default: // favorites
        return {
          icon: "heart",
          title: "Aucun favori pour le moment",
          description:
            "Commencez à sauvegarder vos annonces préférées pour y accéder facilement",
          buttonText: "Découvrir les annonces",
          iconColor: colors.textGrey,
          bgColor: colors.bgLightGrey,
        };
    }
  };

  const config = getVariantConfig();

  return (
    <View style={styles.container}>
      {showIcon && (
        <View
          style={[styles.iconContainer, { backgroundColor: config.bgColor }]}
        >
          <FontAwesome5
            name={config.icon as any}
            size={iconSize}
            color={config.iconColor}
          />
        </View>
      )}

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>{description}</Text>

      {showButton && (
        <TouchableOpacity
          style={styles.button}
          onPress={onButtonPress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  iconContainer: {
    width: 128, // w-32 (32 * 4 = 128)
    height: 128, // h-32
    borderRadius: 64, // rounded-full
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24, // mb-6
  },
  title: {
    fontSize: 20, // text-xl
    fontWeight: "700",
    color: colors.textBlack || "#111827",
    textAlign: "center",
    marginBottom: 12, // mb-3
    lineHeight: 28,
  },
  description: {
    fontSize: 16,
    color: colors.textGrey || "#6b7280",
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 32, // mb-8
    maxWidth: 300, // max-w-sm
  },
  button: {
    backgroundColor: colors.secondary || "#ea580c", // bg-oskar-orange
    paddingHorizontal: 32, // px-8
    paddingVertical: 12, // py-3
    borderRadius: 12, // rounded-xl
    minWidth: 200,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.white,
    textAlign: "center",
  },
});

export default EmptyState;
