// app/publish.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import Header from "@/components/layouts/Header";
import BottomNav from "@/components/layouts/BottomNav";

export default function PublishPage() {
  return (
    <View style={styles.container}>
      <Header title="Publier une annonce" showBackButton={true} />
      <ScrollView style={styles.content}>
        <View style={styles.uploadArea}>
          <FontAwesome5 name="images" size={40} color="#16a34a" />
          <Text style={styles.uploadText}>Ajouter des photos</Text>
          <Text style={styles.uploadSubText}>
            Glissez ou sélectionnez vos fichiers
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Titre de l'annonce</Text>
          <View style={styles.input} />

          <Text style={styles.label}>Description</Text>
          <View style={[styles.input, styles.textarea]} />

          <Text style={styles.label}>Catégorie</Text>
          <View style={styles.input} />

          <Text style={styles.label}>Prix</Text>
          <View style={styles.input} />

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitButtonText}>Publier l'annonce</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <BottomNav currentRoute="publish" />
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
  uploadArea: {
    borderWidth: 2,
    borderColor: "#16a34a",
    borderStyle: "dashed",
    borderRadius: 12,
    padding: 40,
    alignItems: "center",
    marginBottom: 20,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#16a34a",
    marginTop: 10,
  },
  uploadSubText: {
    fontSize: 12,
    color: "#666",
    marginTop: 5,
  },
  form: {
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  input: {
    height: 44,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    backgroundColor: "#f9fafb",
  },
  textarea: {
    height: 100,
  },
  submitButton: {
    backgroundColor: "#16a34a",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
