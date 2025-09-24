import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function SeatSelection() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [animations] = useState({});

  const busDetails = {
    operator: "Safar Express Pvt Ltd",
    type: "A/C Sleeper (2+1)",
    rating: 4.6,
    reviews: 1200,
    berths: "35 Seats / 20 Berths",
  };

  const toggleSeat = (seatId, price, sold) => {
    if (sold) return;

    if (!animations[seatId]) animations[seatId] = new Animated.Value(1);

    Animated.sequence([
      Animated.timing(animations[seatId], { toValue: 1.2, duration: 150, useNativeDriver: true }),
      Animated.timing(animations[seatId], { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();

    const exists = selectedSeats.find((s) => s.id === seatId);
    if (exists) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, { id: seatId, price }]);
    }
  };

  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  // Lower deck (2+1 seater)
  const lowerDeck = [
    [{ id: "L1", price: 399 }, { id: "L2", price: 399 }, { id: "L3", price: 399, sold: true }],
    [{ id: "L4", price: 399 }, { id: "L5", price: 399 }, { id: "L6", price: 399 }],
    [{ id: "L7", price: 399 }, { id: "L8", price: 399, female: true }, { id: "L9", price: 399 }],
    [{ id: "L10", price: 399 }, { id: "L11", price: 399 }, { id: "L12", price: 399 }],
    [{ id: "L13", price: 399 }, { id: "L14", price: 399 }, { id: "L15", price: 399 }],
    [{ id: "L16", price: 399 }, { id: "L17", price: 399, female: true }, { id: "L18", price: 399 }],
    [{ id: "L19", price: 399 }, { id: "L20", price: 399 }, { id: "L21", price: 399, sold: true }],
   [{ id: "L22", price: 399 }, { id: "L23", price: 399 }, { id: "L24", price: 399 }],

  ];

  // Upper deck (1+1 sleeper)
  const upperDeck = [
    [{ id: "U1", price: 600 }, { id: "U2", price: 600, sold: true }],
    [{ id: "U3", price: 600, female: true }, { id: "U4", price: 600 }],
    [{ id: "U5", price: 600 }, { id: "U6", price: 600 }],
        [{ id: "U7", price: 600, female: true }, { id: "U8", price: 600 }],
  ];
const renderSeat = (seat, type = "lower") => {
  const isSelected = selectedSeats.find((s) => s.id === seat.id);
  if (!animations[seat.id]) animations[seat.id] = new Animated.Value(1);

  if (type === "lower") {
    const seatIconUrl = 'https://static.thenounproject.com/png/661611-200.png';

    let opacity = seat.sold ? 0.3 : 1;
    let backgroundColor = '#fff';
    let borderColor = '#4CAF50'; // Default green border

    if (seat.female) {
      borderColor = '#e91e63'; // Pink border for female seats
    }

    if (isSelected) {
      backgroundColor = seat.female ? '#e91e63' : '#4CAF50'; // Green or pink filled
      borderColor = 'transparent';
    }

    return (
      <Animated.View key={seat.id} style={{ transform: [{ scale: animations[seat.id] }], margin: 4 }}>
        <TouchableOpacity
          style={[styles.seat, { borderColor, opacity, backgroundColor }]}
          disabled={seat.sold}
          onPress={() => toggleSeat(seat.id, seat.price, seat.sold)}
        >
          <Image
            source={{ uri: seatIconUrl }}
            style={{ width: 30, height: 30, transform: [{ rotate: '90deg' }] }}
          />
          <Text style={styles.priceText}>₹{seat.price}</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  // Upper deck: simple box with price and background color change
  let backgroundColor = '#fff';
  let borderColor = '#4CAF50';

  if (seat.female) {
    borderColor = '#e91e63';
  }

  if (isSelected) {
    backgroundColor = seat.female ? '#e91e63' : '#4CAF50';
    borderColor = 'transparent';
  }

  if (seat.sold) {
    backgroundColor = '#f2f2f2';
    borderColor = '#ccc';
  }

  return (
    <Animated.View key={seat.id} style={{ transform: [{ scale: animations[seat.id] }], margin: 4 }}>
      <TouchableOpacity
        style={[styles.sleeper, { backgroundColor, borderColor }]}
        disabled={seat.sold}
        onPress={() => toggleSeat(seat.id, seat.price, seat.sold)}
      >
        <Text style={styles.priceText}>₹{seat.price}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};



  return (
    <View style={styles.container}>
      {/* Header */}
    <View style={styles.header}>
  <TouchableOpacity>
    <Ionicons name="arrow-back" size={22} color="#000" />
  </TouchableOpacity>

  <View style={{ marginLeft: 10 }}>
    <Text style={styles.busName}>{busDetails.operator}</Text>

    {/* Green color for bus type */}
    <Text style={[styles.busType, { color: '#4CAF50' }]}>{busDetails.type}</Text>

    {/* Orange color for berths */}
    <Text style={[styles.berths, { color: '#FF6600' }]}>{busDetails.berths}</Text>
  </View>

  <View style={styles.ratingBox}>
    <Text style={{ color: "#fff", fontSize: 12 }}>
      {busDetails.rating}★ ({busDetails.reviews})
    </Text>
  </View>
</View>


      <ScrollView contentContainerStyle={{ padding: 10 }}>
        <View style={{ flexDirection: "row" }}>
          {/* Lower Deck */}
          <View style={[styles.deckContainer, { marginRight: 8 }]}>
            <Text style={styles.sectionTitle}>Lower Deck</Text>
            {lowerDeck.map((row, i) => (
              <View key={`lower-${i}`} style={styles.row}>
                <View style={styles.seatGroup}>{row.slice(0, 1).map((seat) => renderSeat(seat, "lower"))}</View>
                <View style={{ width: 10 }} />
                <View style={styles.seatGroup}>{row.slice(1, 3).map((seat) => renderSeat(seat, "lower"))}</View>
              </View>
            ))}
          </View>

          {/* Upper Deck */}
          <View style={[styles.deckContainer, { marginLeft: 8 }]}>
            <Text style={styles.sectionTitle}>Upper Deck</Text>
            {upperDeck.map((row, i) => (
              <View key={`upper-${i}`} style={styles.row}>
                <View style={styles.seatGroup}>{row.slice(0, 1).map((seat) => renderSeat(seat, "upper"))}</View>
                <View style={{ width: 12 }} />
                <View style={styles.seatGroup}>{row.slice(1, 2).map((seat) => renderSeat(seat, "upper"))}</View>
              </View>
            ))}
          </View>
        </View>

        {/* Know your seat types */}
        <Text style={styles.knowText}>Know your seat types</Text>

        {/* Seat Types Table */}

   <View style={styles.tableContainer}>
  <View style={styles.tableHeader}>
    <Text style={[styles.tableCell, { flex: 2, textAlign: "left", fontWeight: "600" }]}>Type</Text>
    <Text style={[styles.tableCell, { flex: 1, fontWeight: "600" }]}>Seater</Text>
    <Text style={[styles.tableCell, { flex: 1, fontWeight: "600" }]}>Sleeper</Text>
  </View>

  {/* Available */}
  <View style={styles.tableRow}>
    <Text style={[styles.tableCell, { flex: 2, textAlign: "left" }]}>Available</Text>
    <Image
      source={{ uri: 'https://static.thenounproject.com/png/661611-200.png' }}
      style={{ width: 44, height: 44, transform: [{ rotate: '90deg' }] }}
    />
    <View style={[styles.sleeperLegend, { backgroundColor: "#fff", borderColor: "#4CAF50", borderWidth: 1 }]} />
  </View>

  {/* Selected */}
  <View style={styles.tableRow}>
    <Text style={[styles.tableCell, { flex: 2, textAlign: "left" }]}>Selected</Text>
    <Image
      source={{ uri: 'https://static.thenounproject.com/png/661611-200.png' }}
      style={{
        width: 44,
        height: 44,
        transform: [{ rotate: '90deg' }],
        tintColor: '#4CAF50',
      }}
    />
    <View style={[styles.selectedSleeperLegend]} />
  </View>

  {/* Female */}
  <View style={styles.tableRow}>
    <Text style={[styles.tableCell, { flex: 2, textAlign: "left" }]}>Female</Text>
    <Image
      source={{ uri: 'https://static.thenounproject.com/png/661611-200.png' }}
      style={{
        width: 44,
        height: 44,
        transform: [{ rotate: '90deg' }],
        tintColor: '#e91e63',
      }}
    />
    <View style={[styles.sleeperLegend, { backgroundColor: "#fff", borderColor: "#e91e63", borderWidth: 1 }]} />
  </View>

  {/* Sold */}
  <View style={[styles.tableRow]}>
    <Text style={[styles.tableCell, { flex: 2, textAlign: "left" }]}>Sold</Text>
    <Image
      source={{ uri: 'https://static.thenounproject.com/png/661611-200.png' }}
      style={{
        width: 44,
        height: 44,
        transform: [{ rotate: '90deg' }],
        tintColor: '#ccc',
      }}
    />
    <View style={[styles.sleeperLegend, { backgroundColor: "#f2f2f2", borderColor: "#ccc" }]} />
  </View>
</View>




      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>{`${selectedSeats.length} seats selected | ₹${total}`}</Text>
        <TouchableOpacity style={styles.bookBtn}>
          <Text style={styles.bookText}>Select boarding & dropping points</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#eee" },
  header: { flexDirection: "row", alignItems: "center", padding: 15, borderBottomWidth: 1, borderColor: "#eee", justifyContent: "space-between" },
  busName: { fontSize: 16, fontWeight: "600" },
  busType: { fontSize: 13, color: "#666" },
  berths: { fontSize: 12, color: "#999" },
  ratingBox: { backgroundColor: "#4CAF50", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginVertical: 8 },
  deckContainer: { flex: 1, backgroundColor: "#f9f9fc", borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  deck: { width: "100%", alignItems: "center" },
  row: { flexDirection: "row", marginBottom: 8, justifyContent: "center" },
  seatGroup: { flexDirection: "row" },
  seat: {
  width: 50,
  height: 50,
  borderRadius: 6,
  borderWidth: 1,
  justifyContent: "center",
  alignItems: "center",
},
 
  sleeper: { width: 60, height: 110, borderRadius: 6, borderWidth: 1, borderColor: "#4CAF50", justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  seatLabel: { fontSize: 10, color: "#555", marginTop: 2 },
  priceText: { fontSize: 10, fontWeight: "500", marginTop: 2 },
  selectedSeat: { backgroundColor: "#4CAF50", borderColor: "#388E3C" },
  soldSeat: { backgroundColor: "#f2f2f2", borderColor: "#ccc" },
  femaleSeat: { backgroundColor: "#ffe4ec", borderColor: "#e91e63" },
  footer: { borderTopWidth: 1, borderColor: "#eee", padding: 12 },
  footerText: { fontSize: 14, marginBottom: 8 },
  bookBtn: { backgroundColor: "#FF6600", padding:18, borderRadius: 18, alignItems: "center" },
  bookText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  knowText: { fontSize: 20, fontWeight: "600", textAlign: "center", marginVertical: 10 },
  tableContainer: { backgroundColor: "#fff", padding: 10, borderRadius: 8, marginHorizontal: 10, marginBottom: 20, borderWidth: 1, borderColor: "#ddd" },
  tableHeader: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ccc", paddingVertical: 6 },
  tableRow: { flexDirection: "row", paddingVertical: 6, alignItems: "center" },
  tableCell: { fontSize: 12, color: "#555", textAlign: "center" },
  selectedSeatLegend: { width: 20, height: 20, backgroundColor: "#4CAF50", borderRadius: 4, marginHorizontal: 6 },
seatLegend: {
  width: 24,
  height: 24,
  borderRadius: 4,
  marginHorizontal: 38,
  borderWidth: 1,
},

selectedSeatLegend: {
  width: 24,
  height: 24,
  backgroundColor: "#4CAF50",
  borderRadius: 4,
  marginHorizontal: 38,},
  sleeperLegend: {
  width: 60,
  height: 110,
  borderRadius: 6,
  borderWidth: 1,
  borderColor: '#4CAF50',
  backgroundColor: '#fff',
  marginHorizontal: 24,
},

selectedSleeperLegend: {
  width: 60,
  height: 110,
  borderRadius: 6,
  backgroundColor: '#4CAF50',
  marginHorizontal: 24,
},

})
