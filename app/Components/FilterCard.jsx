import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function FilterCard({ title, onPress, color }) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: color || "#f5f5f5" }]} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginRight: 10,
  },
  text: {
    fontSize: 13,
    fontWeight: "500",
    color: "#000",
  },
});
