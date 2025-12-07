import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
type AlertType =
  | "price_drop"
  | "new_message"
  | "available"
  | "expiring"
  | "sold";
type AlertStatus = "read" | "unread";

interface AlertItem {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  timeAgo: string;
  status: AlertStatus;
  icon: string;
  iconColor: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
}

interface RecentAlertsProps {
  title?: string;
  seeAllText?: string;
  alerts?: AlertItem[];
  onSeeAllPress?: () => void;
  onAlertPress?: (id: string) => void;
}

const RecentAlerts: React.FC<RecentAlertsProps> = ({
  title = "Alertes récentes",
  seeAllText = "Voir tout",
  alerts = defaultAlerts,
  onSeeAllPress,
  onAlertPress,
}) => {
  const getIconName = (type: AlertType): keyof typeof FontAwesome5.glyphMap => {
    switch (type) {
      case "price_drop":
        return "tag";
      case "new_message":
        return "comment";
      case "available":
        return "check-circle";
      case "expiring":
        return "clock";
      case "sold":
        return "check";
      default:
        return "bell";
    }
  };

  const handleAlertPress = (id: string) => {
    if (onAlertPress) {
      onAlertPress(id);
    }
  };

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={onSeeAllPress}>
          <Text style={styles.seeAllText}>{seeAllText}</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des alertes */}
      <View style={styles.alertsList}>
        {alerts.map((alert) => (
          <TouchableOpacity
            key={alert.id}
            style={[
              styles.alertCard,
              { borderColor: alert.borderColor },
              alert.status === "unread" && styles.unreadAlert,
            ]}
            onPress={() => handleAlertPress(alert.id)}
            activeOpacity={0.7}
          >
            {/* Icône */}
            <View
              style={[styles.iconContainer, { backgroundColor: alert.bgColor }]}
            >
              <FontAwesome5
                name={getIconName(alert.type)}
                size={18}
                color={alert.iconColor}
              />
            </View>

            {/* Contenu */}
            <View style={styles.alertContent}>
              <View style={styles.alertHeader}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                {alert.status === "unread" && <View style={styles.unreadDot} />}
              </View>

              <Text style={styles.alertMessage} numberOfLines={2}>
                {alert.message}
              </Text>

              <Text style={[styles.alertTime, { color: alert.textColor }]}>
                {alert.timeAgo}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Données par défaut
const defaultAlerts: AlertItem[] = [
  {
    id: "1",
    type: "price_drop",
    title: "Baisse de prix !",
    message: "Le Samsung Galaxy S23 Ultra est maintenant à 425.000 FCFA (-15%)",
    timeAgo: "Il y a 2h",
    status: "unread",
    icon: "tag",
    iconColor: colors.secondary || "#ea580c", // orange
    bgColor: "#fff7ed", // orange-100
    borderColor: "#fdba74", // orange-200
    textColor: colors.secondary || "#ea580c", // orange
  },
  {
    id: "2",
    type: "new_message",
    title: "Nouveau message",
    message: "Aya Traoré a répondu à votre question sur le MacBook Pro",
    timeAgo: "Il y a 5h",
    status: "read",
    icon: "comment",
    iconColor: "#3b82f6", // blue-500
    bgColor: "#eff6ff", // blue-100
    borderColor: "#bfdbfe", // blue-200
    textColor: "#3b82f6", // blue-500
  },
  {
    id: "3",
    type: "available",
    title: "Annonce disponible",
    message: "Le lot de vêtements femme est toujours disponible pour don",
    timeAgo: "Il y a 1j",
    status: "read",
    icon: "check-circle",
    iconColor: colors.primary || "#16a34a", // green
    bgColor: "#f0fdf4", // green-100
    borderColor: "#bbf7d0", // green-200
    textColor: colors.primary || "#16a34a", // green
  },
];

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
    backgroundColor: colors.background?.light || "#f5f5f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16, // mb-4
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "700",
    color: colors.textBlack || "#111827",
  },
  seeAllText: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.secondary || "#ea580c", // text-oskar-orange
  },
  alertsList: {
    gap: 12, // space-y-3 (3 * 4 = 12)
  },
  alertCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12, // gap-3
    backgroundColor: colors.white,
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
    borderWidth: 1,
  },
  unreadAlert: {
    borderWidth: 2,
  },
  iconContainer: {
    width: 40, // w-10
    height: 40, // h-10
    borderRadius: 20, // rounded-full
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  alertContent: {
    flex: 1,
  },
  alertHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4, // mb-1
  },
  alertTitle: {
    fontSize: 14, // text-sm
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary || "#16a34a",
  },
  alertMessage: {
    fontSize: 12, // text-xs
    color: colors.textGrey || "#6b7280",
    lineHeight: 16,
    marginBottom: 8, // mb-2
  },
  alertTime: {
    fontSize: 12, // text-xs
  },
});

export default RecentAlerts;
