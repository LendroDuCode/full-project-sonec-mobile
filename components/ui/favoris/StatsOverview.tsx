import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface StatCard {
  id: string;
  title: string;
  value: string;
  description: string;
  icon: string;
  iconColor: string;
  gradientColors: {
    from: string;
    to: string;
  };
  borderColor: string;
  trend?: "up" | "down" | "neutral";
  badge?: number;
}

interface StatsOverviewProps {
  title?: string;
  stats?: StatCard[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({
  title = "Vos statistiques",
  stats = defaultStats,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.grid}>
        {stats.map((stat) => (
          <View
            key={stat.id}
            style={[
              styles.statCard,
              {
                backgroundColor: stat.gradientColors.from,
                borderColor: stat.borderColor,
                // Gradient simulé avec une couleur de fond (React Native ne supporte pas CSS gradient directement)
                // Pour un vrai gradient, utilisez expo-linear-gradient
              },
            ]}
          >
            {/* En-tête avec icône et tendance/badge */}
            <View style={styles.cardHeader}>
              <FontAwesome5
                name={stat.icon as any}
                size={24}
                color={stat.iconColor}
              />

              {stat.trend === "up" && (
                <FontAwesome5
                  name="arrow-up"
                  size={14}
                  color={stat.iconColor}
                />
              )}

              {stat.trend === "down" && (
                <FontAwesome5
                  name="arrow-down"
                  size={14}
                  color={stat.iconColor}
                />
              )}

              {stat.trend === "neutral" && (
                <FontAwesome5 name="minus" size={14} color={stat.iconColor} />
              )}

              {stat.badge && stat.badge > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{stat.badge}</Text>
                </View>
              )}
            </View>

            {/* Valeur */}
            <Text style={styles.value}>{stat.value}</Text>

            {/* Description */}
            <Text style={styles.description}>{stat.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Données par défaut
const defaultStats: StatCard[] = [
  {
    id: "favorites",
    title: "Favoris",
    value: "24",
    description: "Favoris actifs",
    icon: "heart",
    iconColor: colors.secondary || "#ea580c", // orange
    gradientColors: {
      from: "#fff7ed", // orange-50
      to: "#fed7aa", // orange-100
    },
    borderColor: "#fdba74", // orange-200
    trend: "up",
  },
  {
    id: "views",
    title: "Vues",
    value: "156",
    description: "Vues cette semaine",
    icon: "eye",
    iconColor: "#3b82f6", // blue-500
    gradientColors: {
      from: "#eff6ff", // blue-50
      to: "#dbeafe", // blue-100
    },
    borderColor: "#bfdbfe", // blue-200
    trend: "up",
  },
  {
    id: "notifications",
    title: "Notifications",
    value: "3",
    description: "Nouvelles notifications",
    icon: "bell",
    iconColor: colors.primary || "#16a34a", // green
    gradientColors: {
      from: "#f0fdf4", // green-50
      to: "#dcfce7", // green-100
    },
    borderColor: "#bbf7d0", // green-200
    badge: 3,
  },
  {
    id: "average",
    title: "Durée",
    value: "7j",
    description: "Favoris moyen",
    icon: "clock",
    iconColor: "#8b5cf6", // purple-500
    gradientColors: {
      from: "#faf5ff", // purple-50
      to: "#e9d5ff", // purple-100
    },
    borderColor: "#d8b4fe", // purple-200
    trend: "neutral",
  },
];

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
    marginTop: 24, // mt-6 (6 * 4 = 24)
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "700",
    color: colors.textBlack || "#111827",
    marginBottom: 16, // mb-4
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12, // gap-3 (3 * 4 = 12)
  },
  statCard: {
    width: "48%", // grid-cols-2 (50% - gap)
    backgroundColor: colors.white,
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
    borderWidth: 1,
    // Shadow pour simuler le gradient
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8, // mb-2
  },
  badge: {
    width: 24, // w-6
    height: 24, // h-6
    borderRadius: 12,
    backgroundColor: "#ef4444", // red-500
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "700",
  },
  value: {
    fontSize: 24, // text-2xl
    fontWeight: "700",
    color: colors.textBlack || "#111827",
    marginBottom: 4, // mb-1
  },
  description: {
    fontSize: 12, // text-xs
    color: colors.textGrey || "#6b7280",
  },
});

export default StatsOverview;
