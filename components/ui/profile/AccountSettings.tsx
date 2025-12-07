import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const settings = [
  {
    id: 1,
    title: "Modifier le profil",
    subtitle: "Photo, nom, bio",
    icon: "user-edit",
    bg: "#ffe7d6",
    color: "#f97316",
    link: "/profile/edit",
  },
  {
    id: 2,
    title: "Sécurité",
    subtitle: "Mot de passe, 2FA",
    icon: "lock",
    bg: "#dbeafe",
    color: "#3b82f6",
    link: "/security",
  },
  {
    id: 3,
    title: "Notifications",
    subtitle: "Email, push, SMS",
    icon: "bell",
    bg: "#d1fae5",
    color: "#10b981",
    link: "/notifications",
  },
  {
    id: 4,
    title: "Confidentialité",
    subtitle: "Visibilité, données",
    icon: "shield-alt",
    bg: "#ede9fe",
    color: "#8b5cf6",
    link: "/privacy",
  },
  {
    id: 5,
    title: "Paiements",
    subtitle: "Modes de paiement",
    icon: "credit-card",
    bg: "#fef9c3",
    color: "#ca8a04",
    link: "/payments",
  },
  {
    id: 6,
    title: "Aide & Support",
    subtitle: "FAQ, contact",
    icon: "question-circle",
    bg: "#fee2e2",
    color: "#ef4444",
    link: "/help",
  },
];

export default function AccountSettings() {
  const router = useRouter();

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Paramètres du compte</Text>

      <View style={styles.container}>
        {settings.map((s, i) => (
          <TouchableOpacity
            key={s.id}
            style={[styles.row, i !== settings.length - 1 && styles.rowBorder]}
            onPress={() => router.push(s.link)}
          >
            <View style={styles.rowLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: s.bg }]}>
                <FontAwesome5 name={s.icon} size={18} color={s.color} />
              </View>

              <View>
                <Text style={styles.itemTitle}>{s.title}</Text>
                <Text style={styles.itemSubtitle}>{s.subtitle}</Text>
              </View>
            </View>

            <FontAwesome5 name="chevron-right" size={16} color="#6b7280" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 16,
  },

  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 1,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },

  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  itemTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1f2937",
  },

  itemSubtitle: {
    fontSize: 12,
    color: "#6b7280",
  },
});
