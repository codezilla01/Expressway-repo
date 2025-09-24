import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

// Header Component
function Header({ fromCity, toCity, date, onBack, onEdit }) {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={onBack} style={styles.backCircle}>
        <Ionicons name="arrow-back" size={20} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.searchContainer} onPress={onEdit}>
        <Text style={styles.routeText}>{fromCity} → {toCity}</Text>
        <Text style={styles.dateText}>{date}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onEdit} style={styles.editBtn}>
        <Ionicons name="create-outline" size={20} color="#000" />
      </TouchableOpacity>
    </View>
  );
}

export default function SearchBuses() {
  const { from, to, date } = useLocalSearchParams();
  const router = useRouter();

  const [buses, setBuses] = useState([]);
  const [filteredBuses, setFilteredBuses] = useState([]);
  const [selectedTab, setSelectedTab] = useState("Boarding Points");
  const [selectedChips, setSelectedChips] = useState([]);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filters = ["AC", "Non-AC", "Sleeper", "Seater", "Offers", "New"];

  const getChips = () => {
    let allPoints = [];
    if (selectedTab === "Boarding Points") buses.forEach(bus => allPoints.push(...bus.boardingPoints));
    else if (selectedTab === "Dropping Points") buses.forEach(bus => allPoints.push(...bus.droppingPoints));
    else if (selectedTab === "Operators") buses.forEach(bus => allPoints.push(bus.operator));
    return [...new Set(allPoints)];
  };

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const response = await fetch(
          `https://www.pssplbooking.com/api/buses/search?departure=${from}&destination=${to}&date=${date}`
        );
        const data = await response.json();

        const mappedBuses = data.data.schedules.map((bus) => ({
          id: String(bus.id),
          operator: "PSPL Booking",
          type: bus.bus_type,
          berths: `${bus.available_seats} Available Seats`,
          departure: bus.departure_time,
          arrival: bus.arrival_time,
          duration: "8h 0m",
          seats: bus.available_seats,
          rating: 4.5,
          reviews: "N/A",
          price: 2000,
          boardingPoints: [data.data.origin_city.name],
          droppingPoints: [data.data.destination_city.name],
          features: bus.bus_type.includes("AC") ? ["AC", "Sleeper"] : ["Sleeper"],
        }));

        setBuses(mappedBuses);
        setFilteredBuses(mappedBuses);
      } catch (err) {
        console.error("Error fetching buses:", err);
        setError("Failed to load buses. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBuses();
  }, [from, to, date]);

  useEffect(() => {
    let result = buses;

    if (selectedChips.length > 0) {
      if (selectedTab === "Boarding Points") {
        result = result.filter(bus =>
          bus.boardingPoints.some(point => selectedChips.includes(point))
        );
      } else if (selectedTab === "Dropping Points") {
        result = result.filter(bus =>
          bus.droppingPoints.some(point => selectedChips.includes(point))
        );
      } else if (selectedTab === "Operators") {
        result = result.filter(bus =>
          selectedChips.includes(bus.operator)
        );
      }
    }

    if (selectedFeatures.length > 0) {
      result = result.filter(bus =>
        selectedFeatures.every(f => bus.features.includes(f))
      );
    }

    if (selectedFilters.length > 0) {
      result = result.filter(bus =>
        selectedFilters.every(f => bus.features.includes(f))
      );
    }

    setFilteredBuses(result);
  }, [selectedChips, selectedFeatures, selectedFilters, selectedTab, buses]);

  const handleTabPress = (tab) => {
    setSelectedTab(tab);
    setSelectedChips([]);
  };

  const handleChipPress = (chip) => {
    if (selectedChips.includes(chip)) {
      setSelectedChips(selectedChips.filter(c => c !== chip));
    } else {
      setSelectedChips([...selectedChips, chip]);
    }
  };

  const handleFeaturePress = (feature) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  const toggleFilter = (filter) => {
    if (selectedFilters.includes(filter)) {
      setSelectedFilters(selectedFilters.filter((f) => f !== filter));
    } else {
      setSelectedFilters([...selectedFilters, filter]);
    }
  };

  const chips = getChips();

  return (
    <View style={styles.container}>
      <Header
        fromCity={from || "From"}
        toCity={to || "To"}
        date={date || "Select Date"}
        onBack={() => router.back()}
        onEdit={() => router.push("/Search/Search")}
      />

      <View style={styles.tabContainer}>
        {["Boarding Points", "Dropping Points", "Operators"].map(tab => (
          <TouchableOpacity key={tab} onPress={() => handleTabPress(tab)}>
            <Text style={[styles.tab, selectedTab === tab && styles.activeTab]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.chipsWrapper}>
        {chips.map(chip => (
          <TouchableOpacity
            key={chip}
            style={[styles.chip, selectedChips.includes(chip) && { backgroundColor: "#2575FC" }]}
            onPress={() => handleChipPress(chip)}
            activeOpacity={0.8}
          >
            <Text style={[styles.chipText, selectedChips.includes(chip) && { color: "#fff" }]}>{chip}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#FF6600" style={{ marginTop: 50 }} />
      ) : error ? (
        <View style={{ marginTop: 50, alignItems: "center" }}>
          <Text style={{ fontSize: 18, color: "red" }}>{error}</Text>
        </View>
      ) : filteredBuses.length === 0 ? (
        <View style={{ marginTop: 50, alignItems: "center" }}>
          <Text style={{ fontSize: 18, color: "#555" }}>
            No buses found for selected route and date.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredBuses}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.busCard}
              activeOpacity={0.9}
              onPress={() =>
                router.push({
                  pathname: "/Search/seat",
                  params: {
                    id: item.id,
                    operator: item.operator,
                    type: item.type,
                    departure: item.departure,
                    arrival: item.arrival,
                    duration: item.duration,
                    seats: item.seats,
                    price: item.price,
                  },
                })
              }
            >
              <View style={styles.busHeader}>
                <Text style={styles.busName}>{item.operator}</Text>
                <View style={styles.ratingBox}>
                  <Text style={{ color: "#fff", fontSize: 12 }}>
                    {item.rating}★ ({item.reviews})
                  </Text>
                </View>
              </View>
              <Text style={styles.busType}>{item.type}</Text>
              <Text style={styles.berths}>{item.berths}</Text>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 4 }}>
                {item.boardingPoints.map((point, index) => (
                  <View
                    key={index}
                    style={[styles.pointChip, selectedChips.includes(point) && { backgroundColor: "#ffa500ff" }]}
                  >
                    <Text style={[styles.pointText, selectedChips.includes(point) && { color: "#fff" }]}>
                      {point}
                    </Text>
                  </View>
                ))}
              </ScrollView>

              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 4 }}>
                {item.droppingPoints.map((point, index) => (
                  <View
                    key={index}
                    style={[styles.pointChip, selectedChips.includes(point) && { backgroundColor: "#2575FC" }]}
                  >
                    <Text style={[styles.pointText, selectedChips.includes(point) && { color: "#fff" }]}>
                      {point}
                    </Text>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.timeRow}>
                <Text style={styles.time}>{item.departure}</Text>
                <View style={styles.durationBox}>
                  <Text style={styles.duration}>{item.duration}</Text>
                </View>
                <Text style={styles.time}>{item.arrival}</Text>
              </View>

              <View style={styles.bottomRow}>
                <Text style={{ color: "green" }}>{item.seats} Seats</Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilter(true)}
        >
          <Text style={styles.filterText}>Apply Filters</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={showFilter}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilter(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.heading}>Select Filters</Text>
            {filters.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.filterOption,
                  selectedFilters.includes(item) && {
                    backgroundColor: "#FF6600",
                  },
                ]}
                onPress={() => toggleFilter(item)}
              >
                <Text
                  style={{
                    color: selectedFilters.includes(item) ? "#fff" : "#333",
                    fontSize: 16,
                  }}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => setShowFilter(false)}
            >
              <Text style={styles.applyText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerContainer: { flexDirection: "row", alignItems: "center", padding: 10, backgroundColor: "#fff", borderBottomWidth: 1, borderColor: "#eee" },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FF6600",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
    marginRight: 10,
  },
  searchContainer: { flex: 1, flexDirection: "column", paddingVertical: 8, paddingHorizontal: 12, backgroundColor: "#f2f2f2", borderRadius: 8 },
  routeText: { fontSize: 16, fontWeight: "500", color: "#000" },
  dateText: { fontSize: 12, color: "#666", marginTop: 2 },
  editBtn: { marginLeft: 8 },
  tabContainer: { flexDirection: "row", justifyContent: "space-around", marginTop: 10 },
  activeTab: { fontWeight: "bold", color: "red", borderBottomWidth: 2, borderBottomColor: "red", paddingBottom: 5 },
  tab: { color: "#555", paddingBottom: 5 },
  chip: { backgroundColor: "#f2f2f2", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8 },
  chipText: { color: "#000" },
  busCard: { backgroundColor: "#fff", padding: 15, marginVertical: 8, marginHorizontal: 10, borderRadius: 12, elevation: 2 },
  busHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  busName: { fontSize: 16, fontWeight: "bold" },
  busType: { color: "#555", marginTop: 2 },
  berths: { color: "#888", marginTop: 2, fontSize: 12 },
  pointChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, marginRight: 6, marginTop: 4, alignItems: "center" },
  pointText: { fontSize: 10, color: "#333" },
  timeRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, alignItems: "center" },
  time: { fontWeight: "bold" },
  durationBox: { backgroundColor: "#f2f2f2", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  duration: { fontSize: 12, color: "#555" },
  bottomRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 8, alignItems: "center" },
  price: { fontWeight: "bold", fontSize: 16 },
  ratingBox: { backgroundColor: "green", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  filterButton: {
    backgroundColor: "#FF6600",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },
  filterText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  filterOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 10,
  },
  applyButton: {
    backgroundColor: "#FF6600",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  applyText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  iconBtn: { backgroundColor: "#f2f2f2", padding: 8, borderRadius: 8, elevation: 2 },
  chipsWrapper: { flexDirection: "row", flexWrap: "wrap", marginVertical: 8, paddingHorizontal: 10 },
});
