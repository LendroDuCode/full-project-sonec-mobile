import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const ProfileInfo = () => {
  const infoItems = [
    {
      id: 1,
      icon: "envelope",
      iconBgColor: "#FFF7ED", // bg-orange-100
      iconColor: "#FF6B35", // text-oskar-orange
      label: "Email",
      value: "kouadio.yao@email.com",
      verified: true,
    },
    {
      id: 2,
      icon: "phone",
      iconBgColor: "#EFF6FF", // bg-blue-100
      iconColor: "#007AFF", // text-oskar-blue
      label: "Téléphone",
      value: "+225 07 08 09 10 11",
      verified: true,
    },
    {
      id: 3,
      icon: "map-marker-alt",
      iconBgColor: "#F0FDF4", // bg-green-100
      iconColor: "#34C759", // text-oskar-green
      label: "Localisation",
      value: "Cocody, Abidjan",
      verified: false,
    },
    {
      id: 4,
      icon: "calendar-alt",
      iconBgColor: "#FAF5FF", // bg-purple-100
      iconColor: "#AF52DE", // text-purple-500
      label: "Membre depuis",
      value: "Janvier 2024",
      verified: false,
    },
  ];

  const handleEditPress = () => {
    console.log("Modifier les informations");
    // Ici vous pourriez naviguer vers un écran d'édition
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Header avec titre et bouton Modifier */}
        <View style={styles.header}>
          <Text style={styles.title}>Informations personnelles</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={handleEditPress}
            activeOpacity={0.7}
          >
            <FontAwesome5 name="edit" size={12} color="#FF6B35" />
            <Text style={styles.editText}>Modifier</Text>
          </TouchableOpacity>
        </View>

        {/* Liste des informations */}
        <View style={styles.infoList}>
          {infoItems.map((item) => (
            <View key={item.id} style={styles.infoItem}>
              {/* Icône avec fond coloré */}
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: item.iconBgColor },
                ]}
              >
                <FontAwesome5
                  name={item.icon}
                  size={16}
                  color={item.iconColor}
                />
              </View>

              {/* Texte de l'information */}
              <View style={styles.textContainer}>
                <Text style={styles.label}>{item.label}</Text>
                <Text style={styles.value}>{item.value}</Text>
              </View>

              {/* Badge vérifié si applicable */}
              {item.verified && (
                <View style={styles.verifiedBadge}>
                  <FontAwesome5 name="check-circle" size={12} color="#34C759" />
                  <Text style={styles.verifiedText}>Vérifié</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    marginBottom: 24, // mb-6
  },
  card: {
    backgroundColor: "#FFFFFF", // bg-white
    borderRadius: 16, // rounded-2xl
    padding: 16, // p-4
    // Shadow légère pour iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    // Elevation pour Android
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16, // mb-4
  },
  title: {
    fontSize: 18, // text-lg
    fontWeight: "bold",
    color: "#1A1A1A", // text-oskar-black
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // mr-1 équivalent
  },
  editText: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#FF6B35", // text-oskar-orange
  },
  infoList: {
    gap: 16, // space-y-4
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "flex-start", // items-start
    gap: 12, // gap-3
  },
  iconContainer: {
    width: 40, // w-10
    height: 40, // h-10
    borderRadius: 8, // rounded-lg
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0, // flex-shrink-0
  },
  textContainer: {
    flex: 1, // flex-1
  },
  label: {
    fontSize: 12, // text-xs
    color: "#666666", // text-oskar-grey
    marginBottom: 4, // mb-1
  },
  value: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#1A1A1A", // text-oskar-black
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // gap-1
  },
  verifiedText: {
    fontSize: 12, // text-xs
    color: "#34C759", // text-oskar-green
  },
});

export default ProfileInfo;
