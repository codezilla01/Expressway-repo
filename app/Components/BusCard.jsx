import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BusCard({ name, type, rating, reviews, departure, arrival, duration, price, seats }) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.rowBetween}>
        <Text style={styles.busName}>{name}</Text>
        <View style={styles.ratingBox}>
          <Ionicons name="star" size={12} color="#fff" />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>
      </View>
      <Text style={styles.type}>{type}</Text>

      {/* Time Row */}
      <View style={styles.rowBetween}>
        <Text style={styles.time}>{departure}</Text>
        <Text style={styles.duration}>{duration}</Text>
        <Text style={styles.time}>{arrival}</Text>
      </View>

      {/* Price & Seats */}
      <View style={styles.rowBetween}>
        <Text style={styles.seats}>{seats} Seats</Text>
        <Text style={styles.price}>₹{price}</Text>
      </View>

      {/* Bus Details Button */}
      <TouchableOpacity style={styles.detailsBtn}>
        <Text style={styles.detailsText}>Bus Details</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginVertical: 8,
    padding: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  busName: {
    fontSize: 16,
    fontWeight: "600",
  },
  type: {
    fontSize: 13,
    color: "#666",
    marginBottom: 6,
  },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28a745",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  ratingText: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 2,
  },
  time: {
    fontSize: 15,
    fontWeight: "500",
  },
  duration: {
    fontSize: 12,
    color: "#666",
  },
  seats: {
    fontSize: 13,
    color: "green",
  },
  price: {
    fontSize: 16,
    fontWeight: "600",
  },
  detailsBtn: {
    marginTop: 6,
    paddingVertical: 6,
  },
  detailsText: {
    fontSize: 13,
    color: "#2575FC",
  },
});
