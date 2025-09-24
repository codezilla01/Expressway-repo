import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabFilters() {
  return (
    <View style={styles.container}>
      {[
        { icon: "snow-outline", label: "AC" },
        { icon: "bed-outline", label: "Sleeper" },
        { icon: "bus-outline", label: "New Buses" },
        { icon: "pricetag-outline", label: "Offers" },
      ].map((item, i) => (
        <TouchableOpacity key={i} style={styles.tab}>
          <Ionicons name={item.icon} size={18} color="#333" />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      ))}

      {/* Sort & Filters Button */}
      <TouchableOpacity style={[styles.tab, styles.sortFilter]}>
        <Ionicons name="options-outline" size={18} color="#fff" />
        <Text style={[styles.label, { color: "#fff" }]}>Sort & Filters</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f9f9f9",
    padding: 8,
  },
  tab: {
    alignItems: "center",
    flex: 1,
    paddingVertical: 6,
  },
  label: {
    fontSize: 12,
    marginTop: 2,
  },
  sortFilter: {
    backgroundColor: "#FF5733",
    borderRadius: 6,
    paddingVertical: 8,
    flex: 1.5,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
