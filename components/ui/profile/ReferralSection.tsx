import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";

const ReferralSection = () => {
  const referralCode = "KOUADIO24";

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Parrainez vos amis</Text>
          <Text style={styles.subtitle}>Gagnez 5.000 FCFA par ami inscrit</Text>
        </View>

        <View style={styles.iconWrapper}>
          <FontAwesome5 name="gift" size={22} color="#fff" />
        </View>
      </View>

      {/* Code Parrainage */}
      <View style={styles.fakeBlurBox}>
        <Text style={styles.smallText}>Votre code de parrainage</Text>

        <View style={styles.rowBetween}>
          <Text style={styles.referralCode}>{referralCode}</Text>

          <TouchableOpacity style={styles.copyBtn}>
            <Text style={styles.copyBtnText}>Copier</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Buttons */}
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <FontAwesome5 name="whatsapp" size={18} color="#fff" />
          <Text style={styles.actionText}>WhatsApp</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="share-social" size={18} color="#fff" />
          <Text style={styles.actionText}>Partager</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ReferralSection;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1E88E5",
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#D0E4FF",
    fontSize: 13,
  },

  iconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },

  fakeBlurBox: {
    backgroundColor: "rgba(255,255,255,0.25)", // <- imitation du blur
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },

  smallText: {
    color: "#D0E4FF",
    fontSize: 12,
    marginBottom: 5,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  referralCode: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 2,
  },

  copyBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },

  copyBtnText: {
    color: "#1E88E5",
    fontWeight: "bold",
    fontSize: 14,
  },

  buttonsRow: {
    flexDirection: "row",
    gap: 10,
  },

  actionBtn: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.25)", // <- imitation blur
    paddingVertical: 13,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  actionText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
