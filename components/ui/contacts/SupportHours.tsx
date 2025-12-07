import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface SupportChannel {
  id: string;
  title: string;
  description: string;
  availability: string;
  status: "online" | "available" | "active" | "fast";
  statusText: string;
  icon: string;
  iconColor: string;
  bgColor: string;
  statusColor: string;
  onPress?: () => void;
}

interface SupportHoursProps {
  title?: string;
  channels?: SupportChannel[];
  columns?: number;
}

const SupportHours: React.FC<SupportHoursProps> = ({
  title = "Support client disponible",
  channels = defaultChannels,
  columns = 2,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={[styles.grid, { gap: 12 }]}>
        {channels.map((channel) => (
          <TouchableOpacity
            key={channel.id}
            style={styles.channelCard}
            onPress={channel.onPress}
            activeOpacity={0.8}
          >
            {/* Icône */}
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: channel.bgColor },
              ]}
            >
              <FontAwesome5
                name={channel.icon as any}
                size={20}
                color={channel.iconColor}
              />
            </View>

            {/* Titre et description */}
            <Text style={styles.channelTitle}>{channel.title}</Text>
            <Text style={styles.channelDescription}>{channel.description}</Text>

            {/* Badge de statut */}
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: channel.statusColor },
              ]}
            >
              <FontAwesome5
                name={
                  channel.status === "online"
                    ? "circle"
                    : channel.status === "available"
                      ? "clock"
                      : channel.status === "active"
                        ? "headset"
                        : "bolt"
                }
                size={10}
                color={getStatusTextColor(channel.status)}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: getStatusTextColor(channel.status) },
                ]}
              >
                {channel.statusText}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Fonction utilitaire pour la couleur du texte du statut
const getStatusTextColor = (status: string): string => {
  switch (status) {
    case "online":
      return "#065f46"; // green-700
    case "available":
      return "#1e40af"; // blue-700
    case "active":
      return "#7c3aed"; // purple-600
    case "fast":
      return "#c2410c"; // orange-700
    default:
      return colors.textGrey;
  }
};

// Données par défaut
const defaultChannels: SupportChannel[] = [
  {
    id: "live_chat",
    title: "Chat en direct",
    description: "Lun-Ven: 8h-20h",
    availability: "Lun-Ven: 8h-20h",
    status: "online",
    statusText: "En ligne",
    icon: "comments",
    iconColor: colors.primary || "#16a34a", // green
    bgColor: "#f0fdf4", // green-100
    statusColor: "#d1fae5", // green-200
  },
  {
    id: "email",
    title: "Email",
    description: "Réponse sous 24h",
    availability: "Réponse sous 24h",
    status: "available",
    statusText: "24/7",
    icon: "envelope",
    iconColor: "#3b82f6", // blue-500
    bgColor: "#eff6ff", // blue-100
    statusColor: "#dbeafe", // blue-200
  },
  {
    id: "phone",
    title: "Téléphone",
    description: "Lun-Sam: 8h-18h",
    availability: "Lun-Sam: 8h-18h",
    status: "active",
    statusText: "Actif",
    icon: "phone",
    iconColor: "#8b5cf6", // purple-500
    bgColor: "#faf5ff", // purple-100
    statusColor: "#e9d5ff", // purple-200
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    description: "Instantané",
    availability: "Instantané",
    status: "fast",
    statusText: "Rapide",
    icon: "whatsapp",
    iconColor: colors.secondary || "#ea580c", // orange
    bgColor: "#fff7ed", // orange-100
    statusColor: "#fed7aa", // orange-200
  },
];

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bgLightGrey || "#f9fafb", // bg-oskar-light-grey
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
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
    justifyContent: "space-between",
  },
  channelCard: {
    width: "48%", // grid-cols-2
    backgroundColor: colors.white,
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
    borderWidth: 1,
    borderColor: colors.border || "#e5e7eb", // border-gray-200
    marginBottom: 12,
    // Shadow pour les cartes
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 48, // w-12
    height: 48, // h-12
    borderRadius: 12, // rounded-lg
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12, // mb-3
  },
  channelTitle: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    marginBottom: 4, // mb-1
  },
  channelDescription: {
    fontSize: 12, // text-xs
    color: colors.textGrey || "#6b7280",
    marginBottom: 8, // mb-2
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999, // rounded-full
  },
  statusText: {
    fontSize: 12, // text-xs
    fontWeight: "600",
  },
});

export default SupportHours;
