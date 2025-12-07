import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const transactions = [
  {
    id: 1,
    title: "Vente réussie",
    subtitle: "iPhone 13 Pro Max 256GB",
    amount: "+425.000 FCFA",
    time: "Il y a 2j",
    bgColor: "#d1fae5",
    icon: "arrow-down",
    iconColor: "#10b981",
    amountColor: "#10b981",
  },
  {
    id: 2,
    title: "Échange réalisé",
    subtitle: "Collection de livres",
    amount: "Échange",
    time: "Il y a 5j",
    bgColor: "#dbeafe",
    icon: "exchange-alt",
    iconColor: "#3b82f6",
    amountColor: "#3b82f6",
  },
  {
    id: 3,
    title: "Vente réussie",
    subtitle: "Samsung Galaxy Watch 5",
    amount: "+85.000 FCFA",
    time: "Il y a 1sem",
    bgColor: "#d1fae5",
    icon: "arrow-down",
    iconColor: "#10b981",
    amountColor: "#10b981",
  },
  {
    id: 4,
    title: "Don effectué",
    subtitle: "Vêtements enfants",
    amount: "Don",
    time: "Il y a 2sem",
    bgColor: "#ede9fe",
    icon: "gift",
    iconColor: "#8b5cf6",
    amountColor: "#8b5cf6",
  },
];

const TransactionHistory = () => {
  return (
    <View style={styles.section}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Historique des transactions</Text>
        <Text style={styles.seeAll}>Voir tout</Text>
      </View>

      {/* CONTAINER */}
      <View style={styles.container}>
        {transactions.map((t) => (
          <View key={t.id} style={styles.row}>
            {/* ICON */}
            <View
              style={[styles.iconContainer, { backgroundColor: t.bgColor }]}
            >
              <FontAwesome5 name={t.icon} size={18} color={t.iconColor} />
            </View>

            {/* TEXT SECTION */}
            <View style={styles.flex1}>
              <Text style={styles.titleItem}>{t.title}</Text>
              <Text style={styles.subtitle} numberOfLines={1}>
                {t.subtitle}
              </Text>
            </View>

            {/* AMOUNT */}
            <View style={{ alignItems: "flex-end" }}>
              <Text style={[styles.amount, { color: t.amountColor }]}>
                {t.amount}
              </Text>
              <Text style={styles.time}>{t.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1f2937",
  },
  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f97316",
  },

  container: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderBottomColor: "#f3f4f6",
    borderBottomWidth: 1,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },

  flex1: {
    flex: 1,
    minWidth: 0,
  },

  titleItem: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: "#6b7280",
  },

  amount: {
    fontSize: 14,
    fontWeight: "700",
  },
  time: {
    fontSize: 12,
    color: "#6b7280",
  },
});

export default TransactionHistory;
