// app/(tabs)/home.js
import React, { useRef, useState, useEffect } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Dimensions, Animated, FlatList
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useRouter, useFocusEffect } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import Svg, { Path } from "react-native-svg";
import PaymentsBottomSheet from "../Components/PaymentsBottomSheet";
import { useLocalSearchParams } from "expo-router";

const { width } = Dimensions.get("window");

export default function HomePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Buses");
  const { from, to } = useLocalSearchParams(); // params from Search.js

// ✅ Update cities when redirected from Search
useFocusEffect(
  React.useCallback(() => {
    if (from) setFromCity(from);
    if (to) setToCity(to);
  }, [from, to])
);


  const rotateValues = {
    Buses: useRef(new Animated.Value(0)).current,
    Flights: useRef(new Animated.Value(0)).current,
    Trains: useRef(new Animated.Value(0)).current,
    Hotels: useRef(new Animated.Value(0)).current,
  };

  const tabs = [
    { name: "Buses", icon: require("../../assets/images/bus.png"), path: "/top tabs/buses" },
    { name: "Flights", icon: require("../../assets/images/flight.png"), path: "/top tabs/flights" },
    { name: "Trains", icon: require("../../assets/images/train.png"), path: "/top tabs/trains" },
    { name: "Hotels", icon: require("../../assets/images/hotel.png"), path: "/top tabs/hotels" },
  ];

  const rotateIcon = (tabName, path) => {
    const animatedValue = rotateValues[tabName];
    animatedValue.setValue(0);
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      setActiveTab(tabName);
      if (tabName !== "Buses") router.push(path);
    });
  };

  const getRotation = (animatedValue) =>
    animatedValue.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] });

  useFocusEffect(React.useCallback(() => setActiveTab("Buses"), []));

  // ------------------- BusBooking -------------------
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const swapAnim = useRef(new Animated.Value(0)).current;

  const swapCities = () => {
    Animated.sequence([
      Animated.timing(swapAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(swapAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();
    setFromCity(toCity || "Mumbai");
    setToCity(fromCity || "Delhi");
  };

  const rotate = swapAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

  const onDateChange = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) setDate(selectedDate);
  };

  const setToday = () => setDate(new Date());
  const setTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow);
  };

  const handleSearch = () => {
    if (!fromCity || !toCity) {
      alert("Please select both Leaving From and Going To cities");
      return;
    }
    alert(`Searching buses from ${fromCity} to ${toCity} on ${date.toDateString()}`);
  };

  // ---------------- Offers ----------------
  const offers = [
    "https://sa.adanione.com/-/media/Project/Campaigns/Valentine-s-Day/Offers/Federal-Bank/FEDRIDE10/MWebTC--BOOKBUS--2.jpg",
    "https://sa.adanione.com/-/media/Project/Campaigns/Valentine-s-Day/Offers/SBI-OFFER/SBIRIDE-BUS/MWebTC--9.jpg",
    "https://cdn.prod.website-files.com/6646d773658d32b01a2fcae3/674427358879ccefa00e5267_Blog%20-%20Bus%20Booking%20ICICI.png",
    "https://sa.adanione.com/-/media/Project/Campaigns/Valentine-s-Day/Bus/Bus-Offer/BOOKBUS/M-Web-TC-5.jpg",
    "https://cdn.grabon.in/gograbon/images/web-images/uploads/1617878584233/bus-coupons.jpg",
  ];

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= offers.length) nextIndex = 0;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 2000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  // ---------------- Render ----------------
  return (
    <View style={styles.container}>
      {/* Top Tabs */}
      <View style={styles.topTabs}>
        {tabs.map((tab, idx) => (
          <TouchableOpacity key={idx} style={styles.tabItem} onPress={() => rotateIcon(tab.name, tab.path)}>
            <Animated.Image source={tab.icon} style={[styles.tabIcon, { transform: [{ rotate: getRotation(rotateValues[tab.name]) }] }]} />
            <Text style={[styles.tabText, activeTab === tab.name && styles.activeTab]}>{tab.name}</Text>
            {activeTab === tab.name && <View style={styles.activeLine} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {/* Search Container */}
        <View style={{ flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f9f9f9", }}>
          <View style={{ backgroundColor: "#fff", padding: 20, borderRadius: 20, elevation: 5 }}>
            {/* FROM */}
  <TouchableOpacity style={styles.inputBox} onPress={() => router.push("/Search/Search")}>
    <Ionicons name="location-sharp" size={20} color="#555" style={{ marginRight: 8 }} />
    <Text style={{ fontSize: 16, color: fromCity ? "#000" : "#888" }}>
      {fromCity || "Leaving From"}
    </Text>
  </TouchableOpacity>

  {/* TO */}
  <TouchableOpacity style={styles.inputBox} onPress={() => router.push("/Search/Search")}>
    <Ionicons name="flag-sharp" size={20} color="#555" style={{ marginRight: 8 }} />
    <Text style={{ fontSize: 16, color: toCity ? "#000" : "#888" }}>
      {toCity || "Going To"}
    </Text>
  </TouchableOpacity>

  {/* Swap button positioned between FROM and TO */}
  <TouchableOpacity onPress={swapCities} style={styles.swapBtn}>
    <Animated.View style={{ transform: [{ rotate }] }}>
      <Ionicons name="swap-vertical" size={22} color="#fff" />
    </Animated.View>
  </TouchableOpacity>

            {/* DATE */}
            <TouchableOpacity style={styles.inputBox} onPress={() => setShowPicker(true)}>
              <Ionicons name="calendar-outline" size={20} color="#555" style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 16, color: "#333" }}>{date.toDateString()}</Text>
            </TouchableOpacity>
            {showPicker && <DateTimePicker value={date} mode="date" display="default" onChange={onDateChange} />}

            {/* Today / Tomorrow */}
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginVertical: 15 }}>
              <TouchableOpacity onPress={setToday} style={styles.dateBtn}>
                <Text style={styles.dateBtnText}>Today</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={setTomorrow} style={styles.dateBtn}>
                <Text style={styles.dateBtnText}>Tomorrow</Text>
              </TouchableOpacity>
            </View>

            {/* Search button */}
            <TouchableOpacity onPress={handleSearch} style={{ backgroundColor: "orange", padding: 15, borderRadius: 15 }}>
              <Text style={{ textAlign: "center", color: "#fff", fontSize: 18, fontWeight: "bold" }}>
                Search Buses
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Options moved to middle tabs */}
        <View style={{ paddingHorizontal: 15, marginBottom: 20 }}>
          <View style={styles.quickOptions}>
            <View style={styles.quickItem}>
              <Ionicons name="shield-checkmark" size={24} color="#4CAF50" />
              <Text style={styles.quickText}>Psspl Assured</Text>
            </View>
            <View style={styles.quickItem}>
              <FontAwesome5 name="users" size={22} color="#1E90FF" />
              <Text style={styles.quickText}>Refer & Earn</Text>
            </View>
            <View style={styles.quickItem}>
              <Ionicons name="card-outline" size={24} color="#1E90FF" />
              <Text style={styles.quickText}>Credit Card</Text>
            </View>
            <View style={styles.quickItem}>
              <MaterialIcons name="event" size={24} color="#1E90FF" />
              <Text style={styles.quickText}>Plan Trip</Text>
            </View>
          </View>
        </View>

        {/* Offers Section */}
        <View style={styles.offerContainer}>
          <View style={styles.offerHeader}>
            <Text style={styles.offerTitle}>Offers For You</Text>
            <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
          </View>

          <FlatList
            ref={flatListRef}
            data={offers}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            renderItem={({ item }) => <Image source={{ uri: item }} style={styles.offerImage} />}
          />

          {/* Dots */}
          <View style={styles.dotsContainer}>
            {offers.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, currentIndex === index ? styles.activeDot : styles.inactiveDot]}
              />
            ))}
          </View>
        </View>

        {/* Banner with smooth wavy top and bottom */}
        <View style={{ width: width, marginTop: 20 }}>
          <Svg width={width} height={300}>
            <Path
              d={`M0 40
                  C${width / 4} 0, ${3 * width / 4} 80, ${width} 40
                  L${width} 260
                  C${3 * width / 4} 300, ${width / 4} 220, 0 260
                  Z`}
              fill="orange"
            />
          </Svg>
          <Image
            source={require("../../assets/images/banner.png")}
            style={{
              width: width - 30,
              height: 240,
              position: "absolute",
              top: 0,
              left: 20,
              borderRadius: 20,
              resizeMode: "cover",
            }}
          />
        </View>

<View style={styles.topDestContainer}>
  <View style={styles.topDestHeader}>
    <Text style={styles.topDestTitle}>Top Destinations</Text>
    <TouchableOpacity>
      <Text style={styles.viewAll}>View All</Text>
    </TouchableOpacity>
  </View>

  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {[
      { city: "Delhi", image: { uri: "https://thumbs.dreamstime.com/b/delhi-water-color-illustration-city-65065745.jpg" } },
      { city: "Mumbai", image: { uri: "https://www.shutterstock.com/image-vector/mumbai-skyline-color-buildings-blue-260nw-619922549.jpg" } },
      { city: "Bangalore", image: { uri: "https://as1.ftcdn.net/jpg/01/12/70/92/1000_F_112709233_k8BI4Ugx40IBJzUJFn93iMUq1c7LkaqK.jpg" } },
      { city: "Goa", image: { uri: "https://www.shutterstock.com/image-vector/travel-destination-poster-landscape-tropical-600nw-2452797687.jpg" } },
      { city: "Chennai", image: { uri: "https://thumbs.dreamstime.com/b/detailed-pencil-sketch-chennai-skyline-captivating-cityscape-illustration-featuring-architectural-wonders-364981021.jpg" } },
      { city: "Hyderabad", image: { uri: "https://media.istockphoto.com/id/1215274990/photo/high-wide-angle-view-of-charminar-in-the-night.jpg?s=612x612&w=0&k=20&c=byyIjqgbslf-L191n6SJu0s35fvNoVeWsxV5rIPK7Sk=" } },

    ].map((item, idx) => (
      <TouchableOpacity
        key={idx}
        style={styles.destCard}
        onPress={() => setToCity(item.city)} // ✅ autofill "Going To"
      >
        <Image source={item.image} style={styles.destImage} />
        <View style={styles.overlay} />
        <Text style={styles.destText}>{item.city}</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>


      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  topTabs: { flexDirection: "row", justifyContent: "space-evenly", paddingVertical: 15, marginTop: 10 },
  tabItem: { alignItems: "center", flex: 1 },
  tabIcon: { width: 55, height: 55, resizeMode: "contain" },
  tabText: { marginTop: 5, fontSize: 15, fontWeight: "500", color: "#555" },
  activeTab: { color: "#D84343", fontWeight: "bold" },
  activeLine: { height: 3, backgroundColor: "#D84343", width: 40, marginTop: 3, borderRadius: 2 },

  inputBox: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderColor: "#ddd", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 14, marginBottom: 10 },
  swapBtn: {
  position: "absolute",
  right:40,
  top: 50, // exact vertical position matching your input boxes
  backgroundColor: "#ffa500",
  width: 40,
  height: 40,
  borderRadius: 20,
  alignItems: "center",
  justifyContent: "center",
  elevation: 3,
  zIndex: 10, // ensures it's above input boxes
},

  dateBtn: { backgroundColor: "#ffa500", padding: 12, borderRadius: 12, flex: 1, marginHorizontal: 5 },
  dateBtnText: { textAlign: "center", color: "#fff", fontSize: 16 },

  quickOptions: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#f2f2f2", borderRadius: 15, paddingVertical: 15 },
  quickItem: { alignItems: "center" },
  quickText: { marginTop: 5, fontSize: 12, color: "#555" },

  offerContainer: { paddingHorizontal: 15, marginBottom: 20 },
  offerHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  offerTitle: { fontSize: 18, fontWeight: "bold" },
  viewAll: { color: "#ffa500", fontWeight: "bold" },
  offerImage: { width: width * 0.7, height: 140, borderRadius: 10, marginRight: 12, resizeMode: "cover" },
  dotsContainer: { flexDirection: "row", justifyContent: "center", marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4, marginHorizontal: 3 },
  activeDot: { backgroundColor: "#ffa500" },
  inactiveDot: { backgroundColor: "#ccc" },
 // --- Top Destinations ---
topDestContainer: { paddingHorizontal: 15, marginTop: 20, marginBottom: 30 },
topDestHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 15,
},
topDestTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },
viewAll: { fontSize: 14, fontWeight: "600", color: "#FF7A00" },

destCard: {
  marginRight: 15,
  width: 160,
  height: 120,
  borderRadius: 18,
  overflow: "hidden",
  backgroundColor: "#fff",
  elevation: 5, // shadow for Android
  shadowColor: "#000", // shadow for iOS
  shadowOpacity: 0.2,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 3 },
},
destImage: {
  width: "100%",
  height: "100%",
  borderRadius: 18,
},
overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0,0,0,0.3)",
},
destText: {
  position: "absolute",
  bottom: 10,
  left: 10,
  color: "#fff",
  fontSize: 18,
  fontWeight: "700",
},
})