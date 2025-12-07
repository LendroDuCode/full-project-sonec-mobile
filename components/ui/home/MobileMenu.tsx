// components/MobileMenu.tsx
import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import colors from "../../../constants/colors";
import { useRouter } from "expo-router";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const router = useRouter();
  const translateX = React.useRef(new Animated.Value(-500)).current;

  React.useEffect(() => {
    Animated.timing(translateX, {
      toValue: isOpen ? 0 : -500,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  const handleProfilePress = () => {
    onClose(); // Fermer le menu d'abord
    router.push("/profile"); // Rediriger vers la page profile
  };

  return (
    <Animated.View
      style={[styles.menuContainer, { transform: [{ translateX }] }]}
    >
      <ScrollView style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>OSKAR</Text>

          <TouchableOpacity onPress={onClose}>
            <FontAwesome5 name="times" size={26} color={colors.black} />
          </TouchableOpacity>
        </View>

        {/* Profile - Ajout de TouchableOpacity pour la redirection */}
        <TouchableOpacity
          style={styles.profileBox}
          onPress={handleProfilePress}
          activeOpacity={0.7}
        >
          <Image
            source={{
              uri: "https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-2.jpg",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.profileName}>Kouadio Yao</Text>
            <Text style={styles.profileInfo}>Membre depuis 2024</Text>
          </View>
          {/* Ajout d'une icône pour indiquer que c'est cliquable */}
          <FontAwesome5
            name="chevron-right"
            size={14}
            color={colors.grey}
            style={styles.profileChevron}
          />
        </TouchableOpacity>

        {/* Menu Items */}
        <View style={styles.menuList}>
          <MenuItem icon="home" label="Accueil" />
          <MenuItem icon="gift" label="Dons & Échanges" active />
          <MenuItem icon="tshirt" label="Mode & Chaussures" />
          <MenuItem icon="laptop" label="Électronique" />
          <MenuItem icon="book" label="Éducation & Culture" />
          <MenuItem icon="briefcase" label="Services Locaux" />
          <MenuItem icon="heart" label="Favoris" />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <MenuItem icon="cog" label="Paramètres" />
          <MenuItem icon="question-circle" label="Aide & Support" />
          <MenuItem icon="sign-out-alt" label="Déconnexion" danger />
        </View>
      </ScrollView>
    </Animated.View>
  );
}

type MenuItemProps = {
  icon: string;
  label: string;
  active?: boolean;
  danger?: boolean;
  onPress?: () => void;
};

function MenuItem({
  icon,
  label,
  active = false,
  danger = false,
  onPress,
}: MenuItemProps) {
  return (
    <TouchableOpacity
      style={[styles.menuItem, active && styles.activeItem]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <FontAwesome5
        name={icon}
        size={18}
        color={danger ? colors.danger : active ? colors.primary : colors.grey}
        style={{ width: 24 }}
      />

      <Text
        style={[
          styles.menuText,
          active && styles.activeText,
          danger && { color: colors.danger },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "80%",
    height: "100%",
    backgroundColor: colors.white,
    zIndex: 100,
    paddingTop: 50,
    paddingHorizontal: 10,
    elevation: 50,
  },
  content: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.primary,
  },
  profileBox: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    backgroundColor: colors.lightGrey,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
    position: "relative",
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },
  profileName: {
    fontSize: 16,
    fontWeight: "600",
  },
  profileInfo: {
    fontSize: 12,
    color: colors.grey,
  },
  profileChevron: {
    position: "absolute",
    right: 12,
  },
  menuList: { marginTop: 10 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
  },
  activeItem: {
    backgroundColor: colors.menuActiveBg,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 10,
    color: colors.black,
  },
  activeText: {
    color: colors.primary,
    fontWeight: "bold",
  },
  footer: {
    marginTop: 30,
    borderTopWidth: 1,
    borderColor: "#ddd",
    paddingTop: 20,
  },
});
