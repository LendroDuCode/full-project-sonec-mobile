// app/contact.tsx
import React from "react";
import { View, StyleSheet, ScrollView, SafeAreaView } from "react-native";

import BottomNav from "@/components/layouts/BottomNav";
import Header from "@/components/layouts/Header";
import HeroContact from "@/components/ui/contacts/HeroContact";
import QuickContactMethods from "@/components/ui/contacts/QuickContactMethods";
import ContactForm from "@/components/ui/contacts/ContactForm";
import OfficeInfo from "@/components/ui/contacts/OfficeInfo";
import SupportHours from "@/components/ui/contacts/SupportHours";
import FAQPreview from "@/components/ui/contacts/FAQPreview";
import SocialMedia from "@/components/ui/contacts/SocialMedia";
import EmergencyContact from "@/components/ui/contacts/EmergencyContact";
import ResponseTime from "@/components/ui/contacts/ResponseTime";
import SupportTeam from "@/components/ui/contacts/SupportTeam";
import FeedbackSection from "@/components/ui/contacts/FeedbackSection";
import NewsletterSection from "@/components/ui/contacts/NewsletterSection";
import TrustIndicators from "@/components/ui/contacts/TrustIndicators";

export default function ContactScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header toujours visible */}
      <Header />

      {/* Contenu scrollable */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HeroContact />
        <QuickContactMethods />
        <ContactForm />
        <OfficeInfo />
        <SupportHours />
        <FAQPreview />
        <SocialMedia />
        <EmergencyContact />
        <ResponseTime />
        <SupportTeam />
        <FeedbackSection />
        <NewsletterSection />
        <TrustIndicators />
      </ScrollView>

      {/* Barre de navigation */}
      <BottomNav currentRoute="contact" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },

  scrollContent: {
    paddingBottom: 120,
    // IMPORTANT: espace pour éviter que le contenu soit caché sous la BottomNav
  },
});
