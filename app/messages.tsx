// app/messages.tsx
import BottomNav from "@/components/layouts/BottomNav";
import Header from "@/components/layouts/Header";
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function MessagesPage() {
  return (
    <View style={styles.container}>
      <Header title="Messages" showBackButton={true} />
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Page des Messages</Text>
        <Text style={styles.text}>
          Gérez vos conversations avec les autres utilisateurs.
        </Text>
      </ScrollView>
      <BottomNav currentRoute="messages" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#666",
  },
});
