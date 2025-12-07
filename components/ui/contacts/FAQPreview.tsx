import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const FAQPreview = () => {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const faqItems = [
    {
      id: "1",
      question: "Comment publier une annonce sur OSKAR ?",
      answer:
        "Pour publier une annonce, cliquez sur le bouton '+' en bas, remplissez les informations du produit, ajoutez des photos et publiez. L'annonce sera visible en quelques minutes.",
    },
    {
      id: "2",
      question: "Comment contacter un vendeur ?",
      answer:
        "Cliquez sur le bouton 'Contacter' dans l'annonce pour envoyer un message au vendeur. Vous pouvez aussi appeler directement via le numéro affiché si le vendeur l'a partagé.",
    },
    {
      id: "3",
      question: "Quels sont les frais sur OSKAR ?",
      answer:
        "OSKAR est entièrement gratuit pour les acheteurs et les vendeurs. Nous ne prenons aucune commission sur les ventes. Seuls les coûts éventuels de livraison sont à votre charge.",
    },
    {
      id: "4",
      question: "Comment signaler une annonce suspecte ?",
      answer:
        "Utilisez le bouton 'Signaler' dans l'annonce. Notre équipe examinera le contenu dans les plus brefs délais et prendra les mesures nécessaires.",
    },
    {
      id: "5",
      question: "Comment modifier mon profil ?",
      answer:
        "Accédez à votre profil via l'icône utilisateur, cliquez sur 'Modifier le profil' et mettez à jour vos informations. N'oubliez pas de sauvegarder vos modifications.",
    },
  ];

  const toggleItem = (id: string) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const handleViewAll = () => {
    // Navigation vers une page FAQ complète
    console.log("Voir toutes les FAQ");
    // router.push("/faq"); // Si vous avez une page FAQ dédiée
  };

  return (
    <View style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>Questions fréquentes</Text>
        <TouchableOpacity onPress={handleViewAll} activeOpacity={0.7}>
          <Text style={styles.viewAllText}>Voir tout</Text>
        </TouchableOpacity>
      </View>

      {/* Liste des FAQ */}
      <View style={styles.faqList}>
        {faqItems.map((item) => {
          const isExpanded = expandedItem === item.id;

          return (
            <View key={item.id} style={styles.faqItem}>
              {/* Question (toujours visible) */}
              <TouchableOpacity
                style={[
                  styles.questionButton,
                  isExpanded && styles.questionButtonExpanded,
                ]}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.questionText} numberOfLines={2}>
                  {item.question}
                </Text>
                <FontAwesome5
                  name={isExpanded ? "chevron-up" : "chevron-down"}
                  size={14}
                  color="#6B7280"
                  style={styles.chevronIcon}
                />
              </TouchableOpacity>

              {/* Réponse (visible seulement quand étendu) */}
              {isExpanded && (
                <View style={styles.answerContainer}>
                  <View style={styles.answerDivider} />
                  <Text style={styles.answerText}>{item.answer}</Text>
                </View>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1F2937", // oskar-black
  },
  viewAllText: {
    fontSize: 14,
    color: "#EA580C", // oskar-orange
    fontWeight: "600",
  },
  faqList: {
    gap: 8,
  },
  faqItem: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB", // gray-200
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 1,
    elevation: 1,
  },
  questionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
  },
  questionButtonExpanded: {
    backgroundColor: "#F3F4F6", // oskar-light-grey
    borderBottomWidth: 0,
  },
  questionText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937", // oskar-black
    flex: 1,
    marginRight: 12,
  },
  chevronIcon: {
    flexShrink: 0,
  },
  answerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#F9FAFB",
  },
  answerDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginBottom: 12,
  },
  answerText: {
    fontSize: 13,
    color: "#6B7280", // oskar-grey
    lineHeight: 20,
  },
});

export default FAQPreview;
