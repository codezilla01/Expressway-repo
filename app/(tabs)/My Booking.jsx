// app/(tabs)/bookings.jsx
import React from "react";
import { SafeAreaView, View, Text, Image, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function BookingsScreen() {
  const router = useRouter();

  const goHome = () => {
    router.push("/home");
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Pressable hitSlop={10} onPress={() => { /* refresh logic later */ }}>
          <Ionicons name="refresh" size={22} color="#333" />
        </Pressable>
      </View>

      {/* Illustration + Empty copy */}
      <View style={styles.center}>
        <Image
          source={require("../../assets/images/dinosaur.png")}
          style={styles.ill}
          resizeMode="contain"
        />

        <Text style={styles.emptyTitle}>No trips yet</Text>

        <Text style={styles.emptyCopy}>
          You have not booked any trips yet. Plan your next journey today!
        </Text>

        <Pressable 
          onPress={goHome} 
          style={({ pressed }) => [styles.cta, pressed && { opacity: 0.8 }]}
        >
          <Text style={styles.ctaText}>Book now</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F8F4EF" },
  header: {
    paddingHorizontal: 20,
    marginTop: 20,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: { fontSize: 28, fontWeight: "700", color: "#111" },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start", // stack everything upwards
    paddingHorizontal: 24,
    paddingTop: 30,
  },
  ill: {
    width: "200%",
    height: 350,
    marginBottom: 10, // keeps image + text close
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222",
    marginTop: 74,
    marginBottom: 12,
  },
  emptyCopy: {
    textAlign: "center",
    color: "#444",
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 18,
    paddingHorizontal: 10,
  },
  cta: {
    backgroundColor: "#FFD5C7",
    borderRadius: 28,
    paddingVertical: 14,
    paddingHorizontal: 28,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  ctaText: { fontSize: 18, fontWeight: "800", color: "#1b1b1b" },
});
