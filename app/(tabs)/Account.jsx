// app/(tabs)/profile.jsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function Account() {
  const [currentCity, setCurrentCity] = useState("");

  const mainOptions = [
    { title: "Cancel Booking", icon: "close-circle-outline" },
    { title: "Refer A Friend", icon: "person-add-outline" },
    { title: "Notifications", icon: "notifications-outline" },
  ];

  const secondaryOptions = [
    { title: "Customer Support", icon: "headset-outline" },
    { title: "Write Feedback", icon: "pencil-outline" },
    { title: "About Us", icon: "information-outline" },
    { title: "Terms & Conditions", icon: "file-document-outline" },
    { title: "Privacy Policy", icon: "lock-closed-outline" },
  ];

  const handleCitySelect = () => {
    setCurrentCity(currentCity === "Delhi" ? "Mumbai" : "Delhi");
  };

  const renderOption = (item, textColor, subTextColor) => (
    <TouchableOpacity key={item.title} style={styles.optionRow}>
      <Ionicons name={item.icon} size={22} color="#E53935" style={{ marginRight: 16 }} />
      <Text style={[styles.optionText, { color: textColor }]}>{item.title}</Text>
      {item.subText && <Text style={[styles.subText, { color: subTextColor }]}>{item.subText}</Text>}
      <Ionicons name="chevron-forward" size={20} color="#999" style={{ marginLeft: "auto" }} />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* User Login Card */}
      <TouchableOpacity style={styles.loginCard}>
        <Ionicons name="person-circle-outline" size={60} color="#E53935" style={{ marginRight: 16 }} />
        <Text style={styles.loginText}>Login to avail offers and more</Text>
        <Ionicons name="chevron-forward" size={20} color="#999" style={{ marginLeft: "auto" }} />
      </TouchableOpacity>

      {/* Orange-Themed Section: Current City + Main Options */}
      <View style={[styles.sectionContainer, { backgroundColor: "#FFF3E0", padding: 8, borderRadius: 12 }]}>
        {/* Current City Selector inside first section */}
        <TouchableOpacity style={styles.optionRow} onPress={handleCitySelect}>
          <MaterialCommunityIcons name="city-variant-outline" size={22} color="#E65100" style={{ marginRight: 16 }} />
          <View>
            <Text style={[styles.optionText, { color: "#E65100" }]}>Current City</Text>
            <Text style={[styles.subText, { color: "#FB8C00" }]}>{currentCity || "Select your city"}</Text>
          </View>
        </TouchableOpacity>

        {/* Main Options */}
        {mainOptions.map((item) => renderOption(item, "#E65100", "#FB8C00"))}
      </View>

      {/* Secondary Options Section (Blue Theme) */}
      <View style={[styles.sectionContainer, { backgroundColor: "#E3F2FD", padding: 8, borderRadius: 12, marginTop: 24 }]}>
        {secondaryOptions.map((item) => renderOption(item, "#0D47A1", "#1976D2"))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  loginCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    margin: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
    marginTop: 24,
  },

  loginText: { fontSize: 16, fontWeight: "bold", color: "#FFA500FF" },

  sectionContainer: {
    marginHorizontal: 16,
  },

  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff", // Option card background remains white
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    borderRadius: 8,
    marginTop:10,
  },

  optionText: { fontSize: 16 },
  subText: { fontSize: 14, marginTop: 2 },
});
