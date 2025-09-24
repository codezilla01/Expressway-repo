import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header({ fromCity, toCity, date, onBack }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={22} color="#000" />
      </TouchableOpacity>
      <View style={styles.routeContainer}>
        <Text style={styles.routeText}>{fromCity} → {toCity}</Text>
        <Text style={styles.dateText}>{date}</Text>
      </View>
      <TouchableOpacity>
        <Ionicons name="create-outline" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  backBtn: {
    marginRight: 12,
  },
  routeContainer: {
    flex: 1,
  },
  routeText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000",
  },
  dateText: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
});
