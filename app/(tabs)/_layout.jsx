import React, { useState } from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Modal } from "react-native";
import LoginSheet from "../Components/LoginSheet"; // ✅ import

export default function TabLayout() {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // 🚀 Replace with real login state

  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#FF6600",
          tabBarInactiveTintColor: "gray",
        }}
        screenListeners={{
          tabPress: (e) => {
            // 🔥 Intercept Payments tab
            if (e.target.includes("Payments") && !isLoggedIn) {
              e.preventDefault();
              setShowLogin(true);
            }
          },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="My Booking"
          options={{
            title: "Bookings",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="clipboard-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="Payments"
          options={{
            title: "Payment History",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="card-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="Account"
          options={{
            title: "Account",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      {/* ✅ Login Modal */}
      <LoginSheet
        visible={showLogin}
        onClose={() => setShowLogin(false)}
        onLogin={(mobile) => {
          console.log("User logged in with:", mobile);
          setIsLoggedIn(true);
        }}
      />
    </>
  );
}
