import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5, FontAwesome } from "@expo/vector-icons";
import colors from "../../constants/colors";

type HeaderProps = {
  onMenuPress?: () => void;
};

export default function Header({ onMenuPress }: HeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress}>
        <FontAwesome5 name="bars" size={22} color={colors.black} />
      </TouchableOpacity>

      <Text style={styles.logo}>OSKAR</Text>

      <TouchableOpacity>
        <FontAwesome name="bell-o" size={22} color={colors.black} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    zIndex: 50,
  },
  logo: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: 24,
  },
});
