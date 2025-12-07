// constants/colors.js
const COLORS = {
  // Couleurs principales OSKAR
  primary: "#16a34a", // Vert OSKAR (remplace l'orange)
  secondary: "#ea580c", // Orange (gardé pour d'autres usages)

  // Couleurs de texte
  text: {
    primary: "#111827", // text-oskar-black
    secondary: "#6b7280", // text-oskar-grey
    white: "#ffffff",
    black: "#000000",
  },

  // Couleurs de fond
  background: {
    primary: "#ffffff",
    secondary: "#f9fafb", // bg-oskar-light-grey
    light: "#f5f5f5",
    dark: "#111827",
  },

  // Couleurs d'interface
  orange: "#ea580c", // Gardé pour référence
  green: "#16a34a", // Couleur verte principale
  red: "#ef4444", // Pour erreurs/danger
  yellow: "#f59e0b", // Pour avertissements
  blue: "#3b82f6", // Pour infos
  purple: "#8b5cf6", // Pour actions spéciales

  // Niveaux de gris (tailwind scale)
  gray: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },

  // États
  states: {
    success: "#10b981", // Vert succès
    error: "#dc2626", // Rouge erreur
    warning: "#f59e0b", // Jaune avertissement
    info: "#3b82f6", // Bleu information
  },

  // Spécifiques au design system OSKAR
  oskar: {
    black: "#111827", // text-oskar-black
    grey: "#6b7280", // text-oskar-grey
    lightGrey: "#f9fafb", // bg-oskar-light-grey
    orange: "#ea580c", // bg-oskar-orange (ancien)
    green: "#16a34a", // Nouvelle couleur primaire
  },

  // Alias pour compatibilité
  white: "#ffffff",
  black: "#000000",
  danger: "#dc2626",
  warning: "#f59e0b",
  info: "#3b82f6",
};

export default COLORS;
