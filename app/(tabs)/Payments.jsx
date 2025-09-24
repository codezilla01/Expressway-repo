import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Image,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import {router} from "expo-router";

// Dummy Payments
const data = [
  {
    id: "1",
    title: "Payment #1",
    date: "2025-08-20",
    amount: "₹500",
    status: "Completed",
    bookingId: "BK1001",
    bus: "Volvo AC Sleeper",
    seat: ["12A", "13A"],
    passengers: 2,
  },
  {
    id: "2",
    title: "Payment #2",
    date: "2025-08-22",
    amount: "₹750",
    status: "Pending",
    bookingId: "BK1002",
    bus: "Express Non-AC",
    seat: [],
    passengers: 1,
  },
  {
    id: "3",
    title: "Payment #3",
    date: "2025-08-25",
    amount: "₹1200",
    status: "Failed",
    bookingId: "BK1003",
    bus: "Luxury AC Seater",
    seat: [],
    passengers: 3,
  },
  {
    id: "4",
    title: "Payment #4",
    date: "2025-08-28",
    amount: "₹980",
    status: "Completed",
    bookingId: "BK1004",
    bus: "Deluxe Sleeper",
    seat: ["15D", "14Y"],
    passengers: 2,
  },
  {
    id: "5",
    title: "Payment #5",
    date: "2025-08-29",
    amount: "₹640",
    status: "Completed",
    bookingId: "BK1005",
    bus: "Mini AC Bus",
    seat: ["3A"],
    passengers: 1,
  },
  {
    id: "6",
    title: "Payment #6",
    date: "2025-08-30",
    amount: "₹850",
    status: "Pending",
    bookingId: "BK1006",
    bus: "Luxury Sleeper",
    seat: [],
    passengers: 2,
  },
  {
    id: "7",
    title: "Payment #7",
    date: "2025-08-31",
    amount: "₹1500",
    status: "Completed",
    bookingId: "BK1007",
    bus: "Premium AC Bus",
    seat: ["20C", "21A", "32C", "44B"],
    passengers: 4,
  },
];

// Dummy Bank Accounts
const bankAccounts = [
  {
    id: "1",
    name: "SBI ****1234",
    image: "https://img.icons8.com/color/48/bank-building.png",
  },
  {
    id: "2",
    name: "HDFC ****9876",
    image: "https://img.icons8.com/color/48/bank-cards.png",
  },
  {
    id: "3",
    name: "ICICI ****4567",
    image: "https://img.icons8.com/color/48/merchant-account.png",
  },
];

export default function PaymentsScreen({ navigation }) {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [filteredPayments, setFilteredPayments] = useState(data);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Date filter
  const handleDateChange = (event, date) => {
    setShowPicker(false);
    if (date) {
      const formatted = format(date, "yyyy-MM-dd");
      setSelectedDate(formatted);
      const filtered = data.filter((p) => p.date === formatted);
      setFilteredPayments(filtered);
    }
  };

  // Reset filter
  const resetFilter = () => {
    setSelectedDate(null);
    setFilteredPayments(data);
  };

  // Seat display helper
  const getSeatInfo = (item) => {
    if (item.status === "Pending") return "under Processing";
    if (item.status === "Failed") return "error";
    if (Array.isArray(item.seat)) return item.seat.join(", ");
    return item.seat || "-";
  };

  // Render Bank Accounts
  const renderBankItem = ({ item }) => (
    <View style={styles.bankChip}>
      <Image source={{ uri: item.image }} style={styles.bankLogo} />
      <Text style={styles.bankName}>{item.name}</Text>
    </View>
  );

  // Render Payments
  const renderPaymentItem = ({ item }) => (
    <TouchableOpacity
      style={styles.paymentCard}
      onPress={() => setSelectedPayment(item)}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.paymentTitle}>{item.title}</Text>
        <Text style={styles.paymentDate}>{item.date}</Text>
        <Text style={styles.paymentDetails}>
          Bus: {item.bus} | Seat: {getSeatInfo(item)}
        </Text>
        <Text style={styles.paymentDetails}>
          Passengers: {item.passengers} | Booking ID: {item.bookingId}
        </Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.paymentAmount}>{item.amount}</Text>
        <Text
          style={[
            styles.paymentStatus,
            {
              color:
                item.status === "Completed"
                  ? "#28a745"
                  : item.status === "Pending"
                  ? "#f0ad4e"
                  : "#dc3545",
            },
          ]}
        >
          {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F5F6FA" }}>
      <View style={{ flex: 1 }}>
        {/* Fixed Header */}
        <LinearGradient colors={["#ffa500ff", "#ffa500"]} style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Payments</Text>

            <Image
              source={require("../../assets/images/boy.png")}
              style={styles.headerImage}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.headerSubtitle}>
            View your linked accounts & payment history
          </Text>

          <View style={styles.filterRow}>
            <TouchableOpacity
              style={styles.filterBtn}
              onPress={() => setShowPicker(true)}
            >
              <Ionicons name="calendar-outline" size={18} color="#fff" />
              <Text style={styles.filterText}>
                {selectedDate ? selectedDate : "Filter by date"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetBtn} onPress={resetFilter}>
              <Ionicons name="refresh-outline" size={18} color="#fff" />
              <Text style={styles.filterText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Fixed Bank Accounts */}
    <View style={{ backgroundColor: "#fff" }}>
  <Text style={styles.sectionTitle}>Linked Bank Accounts</Text>
  <FlatList
    data={[...bankAccounts, { id: "add", name: "Add Bank Account" }]}
    horizontal
    keyExtractor={(item) => item.id}
    renderItem={({ item }) =>
      item.id === "add" ? (
        <TouchableOpacity
          style={styles.addBankChip}
          onPress={() => router.push("/navigation/addaccount")}

        >
          <Ionicons name="add-circle-outline" size={24} color="#6C63FF" />
          <Text style={styles.addBankText}>Add Bank</Text>
        </TouchableOpacity>
      ) : (
        renderBankItem({ item })
      )
    }
    contentContainerStyle={{ paddingHorizontal: 16 }}
    showsHorizontalScrollIndicator={false}
  />
</View>


        {/* Scrollable Payments */}
        <View style={{ flex: 1 }}>
          <Text style={styles.sectionTitle}>Payment History</Text>
          <FlatList
            data={filteredPayments}
            keyExtractor={(item) => item.id}
            renderItem={renderPaymentItem}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
          />
        </View>
      </View>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}

      {/* Payment Details Modal */}
      <Modal
        visible={!!selectedPayment}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedPayment(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Payment Details</Text>
            <Text style={styles.modalText}>
              Booking ID: {selectedPayment?.bookingId}
            </Text>
            <Text style={styles.modalText}>Bus: {selectedPayment?.bus}</Text>
            <Text style={styles.modalText}>
              Seat: {selectedPayment ? getSeatInfo(selectedPayment) : "-"}
            </Text>
            <Text style={styles.modalText}>
              Passengers: {selectedPayment?.passengers}
            </Text>
            <Text style={styles.modalText}>Date: {selectedPayment?.date}</Text>
            <Text style={styles.modalText}>
              Amount: {selectedPayment?.amount}
            </Text>
            <Text
              style={[
                styles.modalText,
                {
                  fontWeight: "bold",
                  color:
                    selectedPayment?.status === "Completed"
                      ? "#28a745"
                      : selectedPayment?.status === "Pending"
                      ? "#f0ad4e"
                      : "#dc3545",
                },
              ]}
            >
              Status: {selectedPayment?.status}
            </Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedPayment(null)}
            >
              <Text style={{ color: "#fff", fontWeight: "bold" }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 25,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#f0f0f0",
    fontSize: 14,
    marginTop: 6,
    marginBottom: 12,
  },
  headerImage: {
    width: 150,
    height: 70,
    marginLeft: 8,
  },
  filterRow: {
    flexDirection: "row",
    marginTop: 8,
    justifyContent: "space-between",
  },
  filterBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0075ff",
    padding: 10,
    borderRadius: 20,
  },
  resetBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dc3545",
    padding: 10,
    borderRadius: 20,
  },
  filterText: {
    color: "#fff",
    marginLeft: 6,
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    margin: 16,
    color: "#333",
  },
  bankChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 12,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  addBankChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 12,
    borderRadius: 20,
    elevation: 2,
  },
  addBankText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: "500",
    color: "#6C63FF",
  },
  bankLogo: {
    width: 28,
    height: 28,
    marginRight: 8,
  },
  bankName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#333",
  },
  paymentCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  paymentTitle: { fontSize: 16, fontWeight: "600", color: "#333" },
  paymentDate: { fontSize: 12, color: "#666", marginTop: 4 },
  paymentDetails: { fontSize: 12, color: "#555", marginTop: 2 },
  paymentAmount: { fontSize: 16, fontWeight: "bold", color: "#000" },
  paymentStatus: { fontSize: 12, fontWeight: "600", marginTop: 6 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#6C63FF",
  },
  modalText: {
    fontSize: 14,
    marginBottom: 6,
    color: "#333",
  },
  closeBtn: {
    backgroundColor: "#ffa500ff",
    padding: 12,
    borderRadius: 20,
    marginTop: 16,
    alignItems: "center",
  },
});
