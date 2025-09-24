// app/Search/Search.js
import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Calendar } from "react-native-calendars";

export default function SearchScreen() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [activeInput, setActiveInput] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [journeyDate, setJourneyDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const toInputRef = useRef(null);

  const cities = [
    "Hyderabad",
    "Bangalore",
    "Chennai",
    "Goa",
    "Vijayawada",
    "Nellore",
    "Jaipur",
    "Mangalore",
    "Visakhapatnam",
    "Delhi",
    "Indore",
    "Kolkata",
    "Mumbai",
    "Bihar",
    "Uttar Pradesh",
    "Lucknow"
  ];

  const filteredCities = cities.filter((city) =>
    city.toLowerCase().startsWith(searchText.toLowerCase())
  );

  const handleCitySelect = (city) => {
    if (activeInput === "from") {
      setFromCity(city);
      setSearchText("");
      setActiveInput("to");
      setTimeout(() => toInputRef.current?.focus(), 100);
    } else if (activeInput === "to") {
      setToCity(city);
      setSearchText("");
      setActiveInput(null);
      Keyboard.dismiss();
    }
  };

  const fmtLocal = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };

  const todayStr = fmtLocal(new Date());
  const selectedStr = fmtLocal(journeyDate);

  const isPastStr = (yyyy_mm_dd) => yyyy_mm_dd < todayStr;

  const handleSearch = async () => {
    if (!fromCity || !toCity) {
      alert("Please select both boarding and destination cities.");
      return;
    }

    setLoading(true);
    const dateStr = fmtLocal(journeyDate);

    try {
      // Fetch API data dynamically based on selected from/to/date
      const apiUrl = `https://www.pssplbooking.com/api/buses/search?departure=${"Lucknow"}&destination=${"Delhi"}&date=${"2025-09-30"}`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      router.push({
        pathname: "/Search/SearchBuses",
        params: {
          from: fromCity,
          to: toCity,
          date: dateStr,
          buses: JSON.stringify(data), // Send API data as string
        },
      });
    } catch (error) {
      console.error("API Error:", error);
      alert("Failed to fetch buses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </TouchableOpacity>

      <View style={styles.inputRow}>
        <Ionicons name="location-outline" size={22} color="#FF6600" />
        <TextInput
          placeholder="Boarding Point"
          value={activeInput === "from" ? searchText : fromCity}
          onFocus={() => {
            setActiveInput("from");
            setSearchText(fromCity);
          }}
          onChangeText={(text) => {
            setSearchText(text);
            setActiveInput("from");
          }}
          style={styles.textInput}
        />
      </View>

      <View style={styles.inputRow}>
        <Ionicons name="flag-outline" size={22} color="#2575FC" />
        <TextInput
          ref={toInputRef}
          placeholder="Destination City"
          value={activeInput === "to" ? searchText : toCity}
          onFocus={() => {
            setActiveInput("to");
            setSearchText(toCity);
          }}
          onChangeText={(text) => {
            setSearchText(text);
            setActiveInput("to");
          }}
          style={styles.textInput}
        />
      </View>

      <TouchableOpacity
        style={styles.inputRow}
        onPress={() => setShowDatePicker(true)}
      >
        <Ionicons name="calendar-outline" size={22} color="#28a745" />
        <Text style={{ marginLeft: 10, fontSize: 16 }}>
          {journeyDate.toDateString()}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <Calendar
          current={todayStr}
          minDate={todayStr}
          onDayPress={(day) => {
            if (isPastStr(day.dateString)) return;
            setJourneyDate(new Date(day.dateString));
            setShowDatePicker(false);
          }}
          hideExtraDays
          firstDay={1}
          dayComponent={({ date, state }) => {
            const dateStr = date.dateString;
            const isPast = isPastStr(dateStr);
            const isSelected = dateStr === selectedStr;
            const disabled = state === "disabled" || isPast;

            return (
              <TouchableOpacity
                activeOpacity={0.8}
                disabled={disabled}
                onPress={() => {
                  if (!disabled) {
                    setJourneyDate(new Date(dateStr));
                    setShowDatePicker(false);
                  }
                }}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: isSelected
                    ? "#FF6600"
                    : isPast
                    ? "#eeeeee"
                    : "transparent",
                  alignSelf: "center",
                  marginVertical: 4,
                }}
              >
                <Text
                  style={{
                    fontSize: 15,
                    color: isSelected ? "#fff" : isPast ? "#9e9e9e" : "#111",
                    fontWeight: isSelected ? "700" : "400",
                  }}
                >
                  {date.day}
                </Text>
              </TouchableOpacity>
            );
          }}
          theme={{
            todayTextColor: "#28a745",
            textDisabledColor: "#9e9e9e",
            disabledArrowColor: "#ccc",
          }}
          style={{ borderRadius: 12, elevation: 2 }}
        />
      )}

      {activeInput && searchText !== "" && (
        <View style={styles.cityListContainer}>
          <Text style={styles.heading}>SEARCH RESULTS</Text>
          <FlatList
            data={filteredCities}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.cityItem}
                onPress={() => handleCitySelect(item)}
              >
                <Ionicons
                  name="business"
                  size={20}
                  color="#555"
                  style={{ marginRight: 10 }}
                />
                <Text style={{ fontSize: 16 }}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      <TouchableOpacity
        style={styles.searchButton}
        onPress={handleSearch}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.searchButtonText}>Search Buses</Text>
        )}
      </TouchableOpacity>

      <View style={{ marginTop: 20 }}>
        <Text style={styles.heading}>POPULAR CITIES</Text>
        <FlatList
          data={cities}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.cityItem}
              onPress={() => handleCitySelect(item)}
            >
              <Ionicons
                name="star"
                size={20}
                color="#FF6600"
                style={{ marginRight: 10 }}
              />
              <Text style={{ fontSize: 16 }}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },
  backButton: {
    marginBottom: 15,
    alignSelf: "flex-start",
    backgroundColor: "#FF6600",
    borderRadius: 50,
    padding: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 30,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    backgroundColor: "#fafafa",
    elevation: 1,
  },
  textInput: { flex: 1, fontSize: 16, marginLeft: 10 },
  cityListContainer: { marginTop: 10 },
  heading: { fontWeight: "bold", fontSize: 16, marginBottom: 10 },
  cityItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  searchButton: {
    backgroundColor: "#FF6600",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
    elevation: 2,
  },
  searchButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
