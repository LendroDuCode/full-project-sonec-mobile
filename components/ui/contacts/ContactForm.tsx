import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [selectedSubject, setSelectedSubject] = useState("");
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);
  const [messageCount, setMessageCount] = useState(0);

  const subjects = [
    "Sélectionnez un sujet",
    "Question sur une annonce",
    "Problème technique",
    "Signalement d'un utilisateur",
    "Suggestion d'amélioration",
    "Question sur les paiements",
    "Problème de compte",
    "Autre demande",
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });

    if (field === "message") {
      setMessageCount(value.length);
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.name.trim()) {
      Alert.alert("Erreur", "Veuillez saisir votre nom complet");
      return;
    }

    if (!formData.email.trim()) {
      Alert.alert("Erreur", "Veuillez saisir votre adresse email");
      return;
    }

    if (!formData.email.includes("@")) {
      Alert.alert("Erreur", "Veuillez saisir une adresse email valide");
      return;
    }

    if (!selectedSubject || selectedSubject === "Sélectionnez un sujet") {
      Alert.alert("Erreur", "Veuillez sélectionner un sujet");
      return;
    }

    if (!formData.message.trim() || formData.message.length < 20) {
      Alert.alert(
        "Erreur",
        "Veuillez saisir un message d'au moins 20 caractères",
      );
      return;
    }

    // Simulation d'envoi
    Alert.alert(
      "Message envoyé !",
      "Nous avons bien reçu votre message et vous répondrons dans les plus brefs délais.",
      [{ text: "OK", onPress: resetForm }],
    );
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setSelectedSubject("");
    setMessageCount(0);
  };

  const handleFileUpload = () => {
    Alert.alert(
      "Téléchargement de fichiers",
      "Cette fonctionnalité sera disponible prochainement.",
      [{ text: "OK" }],
    );
  };

  const renderInput = (
    field: string,
    label: string,
    placeholder: string,
    icon: string,
    required = false,
  ) => (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>
        {label} {required && <Text style={styles.required}>*</Text>}
      </Text>
      <View style={styles.inputWrapper}>
        <FontAwesome5
          name={icon as any}
          size={16}
          color="#6B7280"
          style={styles.inputIcon}
        />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={formData[field as keyof typeof formData] as string}
          onChangeText={(text) => handleInputChange(field, text)}
          keyboardType={
            field === "email"
              ? "email-address"
              : field === "phone"
                ? "phone-pad"
                : "default"
          }
          autoCapitalize={field === "name" ? "words" : "none"}
        />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* En-tête du formulaire */}
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <FontAwesome5 name="paper-plane" size={20} color="#EA580C" />
          </View>
          <View>
            <Text style={styles.headerTitle}>Envoyez-nous un message</Text>
            <Text style={styles.headerSubtitle}>
              Nous vous répondrons sous 24h
            </Text>
          </View>
        </View>

        {/* Formulaire */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {renderInput(
            "name",
            "Votre nom complet",
            "Ex: Kouadio Yao",
            "user",
            true,
          )}

          {renderInput(
            "email",
            "Adresse email",
            "votre.email@exemple.com",
            "envelope",
            true,
          )}

          {renderInput(
            "phone",
            "Numéro de téléphone",
            "+225 XX XX XX XX XX",
            "phone-alt",
          )}

          {/* Sélection du sujet */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Sujet de votre demande <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.selectWrapper}
              onPress={() => setShowSubjectDropdown(!showSubjectDropdown)}
              activeOpacity={0.7}
            >
              <FontAwesome5
                name="tag"
                size={16}
                color="#6B7280"
                style={styles.inputIcon}
              />
              <Text
                style={[
                  styles.input,
                  !selectedSubject && styles.placeholderText,
                ]}
              >
                {selectedSubject || "Sélectionnez un sujet"}
              </Text>
              <FontAwesome5
                name={showSubjectDropdown ? "chevron-up" : "chevron-down"}
                size={16}
                color="#6B7280"
                style={styles.selectArrow}
              />
            </TouchableOpacity>

            {/* Dropdown */}
            {showSubjectDropdown && (
              <View style={styles.dropdown}>
                {subjects.map((subject, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dropdownItem,
                      index === 0 && styles.dropdownItemFirst,
                      index === subjects.length - 1 && styles.dropdownItemLast,
                    ]}
                    onPress={() => {
                      setSelectedSubject(index === 0 ? "" : subject);
                      setShowSubjectDropdown(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        styles.dropdownItemText,
                        index === 0 && styles.dropdownItemPlaceholder,
                      ]}
                    >
                      {subject}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Message */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Votre message <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={[styles.textArea, styles.input]}
              placeholder="Décrivez votre demande en détail..."
              placeholderTextColor="#9CA3AF"
              value={formData.message}
              onChangeText={(text) => handleInputChange("message", text)}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />
            <View style={styles.messageCounter}>
              <Text style={styles.counterText}>
                {formData.message.length < 20
                  ? `Minimum ${20 - formData.message.length} caractères`
                  : "✓ Longueur suffisante"}
              </Text>
              <Text style={styles.counterText}>{messageCount} / 1000</Text>
            </View>
          </View>

          {/* Téléchargement de fichiers */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Joindre des fichiers (optionnel)</Text>
            <TouchableOpacity
              style={styles.fileUpload}
              onPress={handleFileUpload}
              activeOpacity={0.7}
            >
              <FontAwesome5 name="cloud-upload-alt" size={32} color="#6B7280" />
              <Text style={styles.fileUploadTitle}>
                Cliquez pour ajouter des fichiers
              </Text>
              <Text style={styles.fileUploadSubtitle}>
                PNG, JPG, PDF jusqu'à 5MB
              </Text>
            </TouchableOpacity>
          </View>

          {/* Bouton d'envoi */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <FontAwesome5
              name="paper-plane"
              size={16}
              color="#FFFFFF"
              style={styles.submitIcon}
            />
            <Text style={styles.submitButtonText}>Envoyer le message</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#F3F4F6", // oskar-light-grey
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  headerIcon: {
    width: 40,
    height: 40,
    backgroundColor: "rgba(234, 88, 12, 0.1)", // oskar-orange avec opacité
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#6B7280", // oskar-grey
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
  },
  required: {
    color: "#EF4444", // Rouge pour l'astérisque
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB", // gray-200
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  selectWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    paddingRight: 16,
    height: 52,
  },
  inputIcon: {
    marginLeft: 16,
    marginRight: 12,
    width: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#1F2937",
    paddingVertical: 14,
    paddingRight: 16,
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  selectArrow: {
    marginLeft: 8,
  },
  dropdown: {
    marginTop: 4,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 1000,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  dropdownItemFirst: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#1F2937",
  },
  dropdownItemPlaceholder: {
    color: "#9CA3AF",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
    paddingTop: 14,
  },
  messageCounter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  counterText: {
    fontSize: 12,
    color: "#6B7280",
  },
  fileUpload: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#D1D5DB", // gray-300
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
  },
  fileUploadTitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1F2937",
    marginTop: 12,
    marginBottom: 4,
  },
  fileUploadSubtitle: {
    fontSize: 12,
    color: "#6B7280",
  },
  submitButton: {
    backgroundColor: "#EA580C", // oskar-orange
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  submitIcon: {
    marginRight: 10,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default ContactForm;
