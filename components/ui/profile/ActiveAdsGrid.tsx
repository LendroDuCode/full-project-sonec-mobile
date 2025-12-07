import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

const ActiveAdsGrid = () => {
  const ads = [
    {
      id: 1,
      title: "iPhone 13 Pro Max 256GB",
      price: "425.000 FCFA",
      status: "Active",
      statusColor: "#34C759", // oskar-green
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/ab4e76e338-2422b5ea2d0e425a3c38.png",
      views: 156,
      likes: 23,
      time: "Publié il y a 3 jours",
      isDraft: false,
      hasImage: true,
    },
    {
      id: 2,
      title: "MacBook Air M2 2023",
      price: "650.000 FCFA",
      status: "Active",
      statusColor: "#34C759",
      image:
        "https://storage.googleapis.com/uxpilot-auth.appspot.com/3f32c004df-1357bd77a77fbf25538f.png",
      views: 89,
      likes: 12,
      time: "Publié il y a 5 jours",
      isDraft: false,
      hasImage: true,
    },
    {
      id: 3,
      title: "Samsung Galaxy S23 Ultra",
      price: "Prix non défini",
      status: "Brouillon",
      statusColor: "#666666", // oskar-grey
      image: null,
      views: null,
      likes: null,
      time: "Modifié il y a 2 jours",
      isDraft: true,
      hasImage: false,
      incomplete: true,
    },
  ];

  const handleEditPress = (adId: number) => {
    console.log(`Edit ad ${adId}`);
  };

  const handleSharePress = (adId: number) => {
    console.log(`Share ad ${adId}`);
  };

  const handleDeletePress = (adId: number) => {
    console.log(`Delete ad ${adId}`);
  };

  const handlePromotePress = (adId: number) => {
    console.log(`Promote ad ${adId}`);
  };

  const handleStatsPress = (adId: number) => {
    console.log(`Stats for ad ${adId}`);
  };

  const handleCompletePress = (adId: number) => {
    console.log(`Complete ad ${adId}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.adsList}>
        {ads.map((ad) => (
          <View
            key={ad.id}
            style={[styles.adCard, ad.isDraft && styles.draftCard]}
          >
            {/* Première ligne : Image + Infos + Actions */}
            <View style={styles.adHeader}>
              {/* Image container avec badge de statut */}
              <View style={styles.imageContainer}>
                {ad.hasImage ? (
                  <Image
                    source={{ uri: ad.image }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.placeholderImage}>
                    <FontAwesome5 name="image" size={32} color="#9CA3AF" />
                  </View>
                )}
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: ad.statusColor },
                  ]}
                >
                  <Text style={styles.statusText}>{ad.status}</Text>
                </View>
              </View>

              {/* Informations de l'annonce */}
              <View style={styles.infoContainer}>
                <Text style={styles.adTitle} numberOfLines={1}>
                  {ad.title}
                </Text>

                <View style={styles.priceContainer}>
                  <Text style={[styles.price, ad.isDraft && styles.draftPrice]}>
                    {ad.price}
                  </Text>
                </View>

                {!ad.isDraft ? (
                  <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                      <FontAwesome5 name="eye" size={10} color="#666666" />
                      <Text style={styles.statText}>{ad.views} vues</Text>
                    </View>
                    <View style={styles.statItem}>
                      <FontAwesome5 name="heart" size={10} color="#666666" />
                      <Text style={styles.statText}>{ad.likes}</Text>
                    </View>
                  </View>
                ) : (
                  <Text style={styles.incompleteText}>Annonce incomplète</Text>
                )}

                <Text style={styles.timeText}>{ad.time}</Text>
              </View>

              {/* Boutons d'actions */}
              <View style={styles.actionsContainer}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => handleEditPress(ad.id)}
                  activeOpacity={0.7}
                >
                  <FontAwesome5 name="edit" size={14} color="#666666" />
                </TouchableOpacity>

                {!ad.isDraft ? (
                  <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => handleSharePress(ad.id)}
                    activeOpacity={0.7}
                  >
                    <FontAwesome5 name="share-alt" size={14} color="#666666" />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDeletePress(ad.id)}
                    activeOpacity={0.7}
                  >
                    <FontAwesome5 name="trash" size={14} color="#EF4444" />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Deuxième ligne : Boutons d'actions principales */}
            <View style={styles.actionButtonsRow}>
              {!ad.isDraft ? (
                <>
                  <TouchableOpacity
                    style={styles.promoteButton}
                    onPress={() => handlePromotePress(ad.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.promoteButtonText}>Promouvoir</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.statsButton}
                    onPress={() => handleStatsPress(ad.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.statsButtonText}>Statistiques</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <TouchableOpacity
                  style={styles.completeButton}
                  onPress={() => handleCompletePress(ad.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.completeButtonText}>
                    Terminer l'annonce
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16, // px-4
    marginBottom: 24, // mb-6
  },
  adsList: {
    gap: 12, // space-y-3
  },
  adCard: {
    backgroundColor: "#FFFFFF", // bg-white
    borderRadius: 16, // rounded-2xl
    overflow: "hidden",
    // Shadow pour iOS
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    // Elevation pour Android
    elevation: 2,
  },
  draftCard: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#D1D5DB", // border-gray-300
    backgroundColor: "#FFFFFF",
  },
  adHeader: {
    flexDirection: "row",
    gap: 12, // gap-3
    padding: 12, // p-3
  },
  imageContainer: {
    width: 96, // w-24
    height: 96, // h-24
    borderRadius: 12, // rounded-xl
    overflow: "hidden",
    position: "relative",
    flexShrink: 0, // flex-shrink-0
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholderImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#E5E7EB", // bg-gray-200
    justifyContent: "center",
    alignItems: "center",
  },
  statusBadge: {
    position: "absolute",
    top: 8, // top-2
    left: 8, // left-2
    paddingHorizontal: 8, // px-2
    paddingVertical: 4, // py-1
    borderRadius: 12, // rounded-full
  },
  statusText: {
    color: "#FFFFFF",
    fontSize: 10, // text-xs
    fontWeight: "bold",
  },
  infoContainer: {
    flex: 1, // flex-1
    minWidth: 0, // min-w-0
  },
  adTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1A1A1A", // text-oskar-black
    marginBottom: 4, // mb-1
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8, // gap-2
    marginBottom: 8, // mb-2
  },
  price: {
    fontSize: 18, // text-lg
    fontWeight: "bold",
    color: "#FF6B35", // text-oskar-orange
  },
  draftPrice: {
    color: "#666666", // text-oskar-grey
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12, // gap-3
    marginBottom: 8, // mb-2
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4, // gap-1
  },
  statText: {
    fontSize: 12, // text-xs
    color: "#666666", // text-oskar-grey
  },
  incompleteText: {
    fontSize: 12,
    color: "#666666",
    marginBottom: 8,
  },
  timeText: {
    fontSize: 12, // text-xs
    color: "#666666", // text-oskar-grey
  },
  actionsContainer: {
    flexDirection: "column",
    gap: 8, // gap-2
  },
  actionButton: {
    width: 32, // w-8
    height: 32, // h-8
    backgroundColor: "#F5F5F7", // bg-oskar-light-grey
    borderRadius: 8, // rounded-lg
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#FEF2F2", // bg-red-50
  },
  actionButtonsRow: {
    flexDirection: "row",
    gap: 8, // gap-2
    paddingHorizontal: 12, // px-3
    paddingBottom: 12, // pb-3
  },
  promoteButton: {
    flex: 1, // flex-1
    backgroundColor: "#F5F5F7", // bg-oskar-light-grey
    paddingVertical: 8, // py-2
    borderRadius: 8, // rounded-lg
    alignItems: "center",
  },
  promoteButtonText: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#1A1A1A", // text-oskar-black
  },
  statsButton: {
    flex: 1, // flex-1
    backgroundColor: "#FF6B35", // bg-oskar-orange
    paddingVertical: 8, // py-2
    borderRadius: 8, // rounded-lg
    alignItems: "center",
  },
  statsButtonText: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#FFFFFF", // text-white
  },
  completeButton: {
    width: "100%",
    backgroundColor: "#FF6B35", // bg-oskar-orange
    paddingVertical: 8, // py-2
    borderRadius: 8, // rounded-lg
    alignItems: "center",
  },
  completeButtonText: {
    fontSize: 14, // text-sm
    fontWeight: "600", // font-semibold
    color: "#FFFFFF", // text-white
  },
});

export default ActiveAdsGrid;
