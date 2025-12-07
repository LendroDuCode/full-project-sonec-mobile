import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
} from "react-native";

const { width } = Dimensions.get("window");

const slides = [
  {
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/6bd27727dc-863287eaa4902e96d1a5.png",
    text: "Il suffit d'un clic pour que les bonnes choses circulent",
    type: "center",
  },
  {
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/7ca3aec08e-c8797c6f183efa9b4da5.png",
    type: "bottom",
    badge: "PUBLICITÉ",
    badgeColor: "#f97316",
    title: "La fibre la plus rapide de Côte d'Ivoire",
    desc: "Passez à la vitesse supérieure dès maintenant.",
    btn: "Découvrir les offres",
    btnColor: "#f97316",
  },
  {
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/82e4a7061e-eb1ff5c1daeba9c55577.png",
    type: "bottom",
    badge: "PUBLICITÉ",
    badgeColor: "#22c55e",
    title: "Votre repas préféré, livré en 30 min",
    desc: "-20% sur la première commande avec le code OSKAR20.",
    btn: "Commander maintenant",
    btnColor: "#22c55e",
  },
];

export default function HeroCarousel() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.wrapper}>
      {/* SLIDER */}
      <Animated.ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToAlignment="center"
        decelerationRate="fast"
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        scrollEventThrottle={16}
      >
        {slides.map((slide, index) => (
          <View key={index} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.image} />

            {/* OVERLAY CENTER */}
            {slide.type === "center" && (
              <View style={styles.overlayCenter}>
                <Text style={styles.heroText}>{slide.text}</Text>
              </View>
            )}

            {/* OVERLAY BOTTOM */}
            {slide.type === "bottom" && (
              <View style={styles.overlayBottom}>
                <Text
                  style={[styles.badge, { backgroundColor: slide.badgeColor }]}
                >
                  {slide.badge}
                </Text>

                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.desc}>{slide.desc}</Text>

                <TouchableOpacity
                  style={[styles.button, { backgroundColor: slide.btnColor }]}
                >
                  <Text style={styles.buttonText}>{slide.btn}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}
      </Animated.ScrollView>

      {/* DOTS */}
      <View style={styles.dotsContainer}>
        {slides.map((_, index) => {
          const opacity = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });

          return (
            <Animated.View key={index} style={[styles.dot, { opacity }]} />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 230,
    marginHorizontal: 16,
    marginTop: 15,
    borderRadius: 18,
    overflow: "hidden",
  },
  slide: {
    width,
    height: 230,
    justifyContent: "flex-end",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },

  /* === OVERLAY CENTER === */
  overlayCenter: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  heroText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  /* === OVERLAY BOTTOM === */
  overlayBottom: {
    width: "100%",
    padding: 16,
    backgroundColor: "rgba(0,0,0,0.55)",
  },
  badge: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 10,
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },
  desc: {
    color: "#fff",
    opacity: 0.9,
    marginBottom: 12,
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  /* === DOTS === */
  dotsContainer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: "#fff",
    marginHorizontal: 4,
    borderRadius: 4,
  },
});
