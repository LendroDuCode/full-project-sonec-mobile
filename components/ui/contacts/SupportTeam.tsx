import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "@/constants/colors";

// Types
interface SupportMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: "online" | "away" | "busy" | "offline";
  languages?: string[];
  rating?: number;
  experience?: string;
  onCallPress?: () => void;
  onMessagePress?: () => void;
}

interface SupportTeamProps {
  title?: string;
  members?: SupportMember[];
  showActions?: boolean;
  onMemberPress?: (member: SupportMember) => void;
}

const SupportTeam: React.FC<SupportTeamProps> = ({
  title = "Notre équipe support",
  members = defaultMembers,
  showActions = true,
  onMemberPress,
}) => {
  const getStatusConfig = (status: SupportMember["status"]) => {
    const configs = {
      online: {
        label: "En ligne",
        icon: "circle",
        color: "#16a34a", // green-600
        bgColor: "#d1fae5", // green-100
        textColor: "#065f46", // green-800
      },
      away: {
        label: "Absent(e)",
        icon: "clock",
        color: "#f59e0b", // yellow-500
        bgColor: "#fef3c7", // yellow-100
        textColor: "#92400e", // yellow-800
      },
      busy: {
        label: "Occupé(e)",
        icon: "user-clock",
        color: "#ef4444", // red-500
        bgColor: "#fee2e2", // red-100
        textColor: "#991b1b", // red-800
      },
      offline: {
        label: "Hors ligne",
        icon: "moon",
        color: "#6b7280", // gray-500
        bgColor: "#f3f4f6", // gray-100
        textColor: "#374151", // gray-700
      },
    };
    return configs[status];
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.membersList}>
        {members.map((member) => {
          const statusConfig = getStatusConfig(member.status);

          return (
            <TouchableOpacity
              key={member.id}
              style={styles.memberCard}
              onPress={() => onMemberPress?.(member)}
              activeOpacity={0.8}
            >
              {/* Avatar */}
              <Image
                source={{ uri: member.avatar }}
                style={styles.avatar}
                resizeMode="cover"
              />

              {/* Informations */}
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberRole}>{member.role}</Text>

                {/* Statut */}
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusConfig.bgColor },
                  ]}
                >
                  <FontAwesome5
                    name={statusConfig.icon as any}
                    size={10}
                    color={statusConfig.color}
                  />
                  <Text
                    style={[
                      styles.statusText,
                      { color: statusConfig.textColor },
                    ]}
                  >
                    {statusConfig.label}
                  </Text>
                </View>

                {/* Informations supplémentaires */}
                {member.languages && (
                  <View style={styles.languagesContainer}>
                    {member.languages.map((lang, index) => (
                      <View key={index} style={styles.languageChip}>
                        <Text style={styles.languageText}>{lang}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {member.experience && (
                  <Text style={styles.experienceText}>{member.experience}</Text>
                )}
              </View>

              {/* Actions */}
              {showActions && (
                <View style={styles.actionsContainer}>
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={member.onCallPress}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <FontAwesome5
                      name="phone"
                      size={16}
                      color={colors.primary}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={member.onMessagePress}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <FontAwesome5
                      name="comment"
                      size={16}
                      color={colors.primary}
                    />
                  </TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

// Données par défaut
const defaultMembers: SupportMember[] = [
  {
    id: "1",
    name: "Adjoua Marie",
    role: "Responsable Support Client",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-5.jpg",
    status: "online",
    languages: ["Français", "Anglais"],
    experience: "5 ans d'expérience",
    rating: 4.9,
  },
  {
    id: "2",
    name: "Kouassi Franck",
    role: "Support Technique",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-3.jpg",
    status: "online",
    languages: ["Français", "Dioula"],
    experience: "3 ans d'expérience",
    rating: 4.8,
  },
  {
    id: "3",
    name: "N'Guessan Aya",
    role: "Service Commercial",
    avatar:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-6.jpg",
    status: "away",
    languages: ["Français", "Baoulé"],
    experience: "4 ans d'expérience",
    rating: 4.7,
  },
];

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    paddingVertical: 24, // py-6
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "700",
    color: colors.textBlack || "#111827",
    marginBottom: 16, // mb-4
  },
  membersList: {
    gap: 12, // space-y-3
  },
  memberCard: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border || "#e5e7eb", // border-gray-200
    borderRadius: 12, // rounded-xl
    padding: 16, // p-4
    alignItems: "center",
    gap: 16, // gap-4
  },
  avatar: {
    width: 64, // w-16
    height: 64, // h-16
    borderRadius: 32, // rounded-full
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textBlack || "#111827",
    marginBottom: 4, // mb-1
  },
  memberRole: {
    fontSize: 14, // text-sm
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
    marginBottom: 8,
  },
  statusText: {
    fontSize: 12, // text-xs
    fontWeight: "600",
  },
  languagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
    marginTop: 8,
  },
  languageChip: {
    backgroundColor: colors.bgLightGrey,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  languageText: {
    fontSize: 11,
    color: colors.textGrey,
  },
  experienceText: {
    fontSize: 12,
    color: colors.textGrey,
    marginTop: 4,
    fontStyle: "italic",
  },
  actionsContainer: {
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bgLightGrey,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SupportTeam;
