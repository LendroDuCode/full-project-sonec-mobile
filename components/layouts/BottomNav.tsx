// components/BottomNav.tsx
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useRouter, usePathname } from "expo-router";

// Types
type NavItem = {
  id: string;
  icon: keyof typeof FontAwesome5.glyphMap;
  label: string;
  route: string;
  hasBadge?: boolean;
};

interface BottomNavProps {
  currentRoute?: string;
}

export default function BottomNav({ currentRoute }: BottomNavProps) {
  const router = useRouter();
  const pathname = usePathname();

  // Déterminer la route actuelle basée sur le pathname
  const getCurrentRoute = () => {
    if (currentRoute) return currentRoute;

    if (pathname === "/") return "home";
    if (pathname === "/contact") return "contact";
    if (pathname === "/favorites") return "favorites";
    if (pathname === "/messages") return "messages";
    if (pathname === "/publish") return "publish";
    return "home";
  };

  const currentActiveRoute = getCurrentRoute();

  const navItems: NavItem[] = [
    { id: "home", icon: "home", label: "Accueil", route: "/" },
    { id: "contact", icon: "phone-alt", label: "Contact", route: "/contact" },
    { id: "publish", icon: "plus", label: "Publier", route: "/publish" },
    { id: "favorites", icon: "heart", label: "Favoris", route: "/favorites" },
    {
      id: "messages",
      icon: "comment-dots",
      label: "Messages",
      route: "/messages",
      hasBadge: true,
    },
  ];

  const handleNavigation = (route: string) => {
    console.log("Navigation vers:", route);
    router.push(route);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.navBar}>
        {navItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.navItem}
            onPress={() => handleNavigation(item.route)}
            activeOpacity={0.7}
          >
            {/* Bouton spécial pour "Publier" (au centre) */}
            {item.id === "publish" ? (
              <View style={styles.publishButton}>
                <FontAwesome5 name={item.icon} size={20} color="#fff" />
              </View>
            ) : (
              <>
                {/* Icône normale */}
                <View style={styles.iconContainer}>
                  <FontAwesome5
                    name={item.icon}
                    size={20}
                    color={
                      currentActiveRoute === item.id ? "#16a34a" : "#6b7280"
                    }
                  />
                  {/* Badge de notification pour les messages */}
                  {item.hasBadge && <View style={styles.badge} />}
                </View>
                <Text
                  style={[
                    styles.label,
                    currentActiveRoute === item.id && styles.labelActive,
                  ]}
                >
                  {item.label}
                </Text>
              </>
            )}
            {/* Label spécial pour "Publier" */}
            {item.id === "publish" && (
              <Text style={styles.publishLabel}>{item.label}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 10,
  },
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 12,
    backgroundColor: "#fff",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    position: "relative",
    paddingTop: 4,
  },
  iconContainer: {
    position: "relative",
  },
  publishButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#16a34a",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 10,
  },
  publishLabel: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 6,
    fontWeight: "500",
  },
  label: {
    fontSize: 10,
    color: "#6b7280",
    marginTop: 4,
    fontWeight: "500",
  },
  labelActive: {
    color: "#16a34a",
    fontWeight: "600",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
    borderWidth: 1.5,
    borderColor: "#fff",
  },
});
