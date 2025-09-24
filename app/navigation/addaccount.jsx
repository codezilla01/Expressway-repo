import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  ImageBackground,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
  Modal,
  Linking,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const BANKS = [
  { id: "1", name: "Axis Bank", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVJ4j8strBHI8XRQ0UJY7mDkw9zCF09OV-Vw&s" },
  { id: "2", name: "HDFC Bank", logo: "https://icon2.cleanpng.com/lnd/20241224/ja/c98fd7fa29ba4f6ff816d90311ab67.webp" },
  { id: "3", name: "ICICI Bank", logo: "https://play-lh.googleusercontent.com/3k0f2yWl15mhkyltVQoqwmfRcm6ywTDYOttNHusElScrqjxYHLK82oVnjt3wQJQyPw" },
  { id: "4", name: "State Bank of India", logo: "https://www.livelaw.in/cms/wp-content/uploads/2015/12/State-Bank-of-India-SBI-min.jpg" },
  { id: "5", name: "Punjab National Bank", logo: "https://www.sarkaritel.com/wp-content/uploads/2025/05/pnb-logo.jpg" },
  { id: "6", name: "Bank of Baroda", logo: "https://crystalpng.com/wp-content/uploads/2025/02/Kotak_Logo.png" },
  { id: "7", name: "ACE Co Operative Bank Ltd", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwKYt-B0eE0TG0bwxCp7xZ0Ix5oDPqKOwimg&s" },
  { id: "8", name: "AU Small Finance Bank", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMxy2TpKFOuu8YXMfr6C-H6IiGo88vXkCgchIY7Io65whlOZVfyH4aNx0nnJ1VQam2S5E&usqp=CAU" },
  { id: "9", name: "Yes Bank", logo: "https://startinup.up.gov.in/wp-content/uploads/2022/12/yes-bank.png" },
  { id: "10", name: "Kotak Mahindra Bank", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ802sKBWvoOUwNAv5KdxAjp1uMEHHVb_iqw&s" },
  { id: "11", name: "IDFC First Bank", logo: "https://w7.pngwing.com/pngs/481/486/png-transparent-idfc-first-bank-logo-round-bank-logos-thumbnail.png" },
  { id: "12", name: "IndusInd Bank", logo: "https://i.pinimg.com/736x/01/28/25/0128254f4655e5936c8726883f71a212.jpg" },
  { id: "13", name: "Union Bank of India", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6nEDkb3FuIUeosGaeTgsu_lSUnNMl36RCZFALKuSVzHQ0BMdTRBtgn1YIowx3Oase07U&usqp=CAU" },
  { id: "14", name: "Central Bank of India", logo: "https://parlebazaar.com/wp-content/uploads/2021/06/Central-bank-of-India-Logo-1200x1200-1.png" },
  { id: "15", name: "Canara Bank", logo: "https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/650bd28469ac7-logo.png" },
  { id: "16", name: "Indian Bank", logo: "https://i.pinimg.com/736x/4f/b9/6e/4fb96e46b0da305f6e970d8c9c489ebd.jpg" },
  { id: "17", name: "IDBI Bank", logo: "https://cdn.slidesharecdn.com/ss_thumbnails/idbibank-241105070657-e7165c40-thumbnail.jpg?width=640&height=640&fit=bounds" },
  { id: "18", name: "Bank of India", logo: "https://logos-world.net/wp-content/uploads/2020/01/Bank-of-India-Logo-before-2011.png" },
];

export default function AddAccount() {
  const [search, setSearch] = useState("");
  const [selectedBank, setSelectedBank] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  const filteredBanks = BANKS.filter((bank) =>
    bank.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleBankSelect = (bank) => {
    setSelectedBank(bank);
    setModalVisible(true);
  };

  const openGooglePay = () => {
    if (Platform.OS === "android") {
      Linking.openURL("tez://upi/");
    } else {
      Linking.openURL("https://apps.apple.com/in/app/google-pay/id1193357041");
    }
  };

  const topBanks = filteredBanks.slice(0, 6);
  const allBanks = filteredBanks.slice(6);

  // Render item for FlatList (all banks)
  const renderBankItem = ({ item }) => (
    <TouchableOpacity
      style={styles.bankRow}
      onPress={() => handleBankSelect(item)}
    >
      <Image source={{ uri: item.logo }} style={styles.bankLogoSmall} />
      <Text style={styles.bankRowText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerWrapper}>
        <ImageBackground
          source={require("../../assets/images/illustration.png")}
          style={styles.headerBg}
          imageStyle={styles.headerImage}
          resizeMode="cover"
        >
          <View style={styles.topRow}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color="#000" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Ionicons name="help-circle-outline" size={22} color="#000" />
            </TouchableOpacity>
          </View>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Add bank account</Text>
            <Text style={styles.headerSubtitle}>
              By continuing, UPI IDs for smart routing will be added & UPI
            </Text>
          </View>
        </ImageBackground>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchWrapper}>
        <Ionicons name="business-outline" size={18} color="#777" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search banks"
          placeholderTextColor="#777"
          value={search}
          onChangeText={setSearch}
        />
        <Ionicons name="search-outline" size={18} color="#777" />
      </View>

      {/* FLATLIST FOR SCROLLABLE CONTENT */}
      <FlatList
        data={allBanks}
        keyExtractor={(item) => item.id}
        renderItem={renderBankItem}
        ListHeaderComponent={
          <>
            <Text style={styles.sectionTitle}>Select your bank</Text>
            <View style={styles.grid}>
              {topBanks.map((bank) => (
                <TouchableOpacity
                  key={bank.id}
                  style={styles.bankCard}
                  onPress={() => handleBankSelect(bank)}
                >
                  <Image source={{ uri: bank.logo }} style={styles.bankLogo} />
                  <Text style={styles.bankName}>{bank.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.sectionTitle}>All banks</Text>
          </>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* MODAL FOR ADD ACCOUNT STEPS */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              Add {selectedBank?.name} in Google Pay
            </Text>
            <Text style={styles.step}>1. Open Google Pay.</Text>
            <Text style={styles.step}>2. Tap your Profile (top right).</Text>
            <Text style={styles.step}>3. Select “Bank Account”.</Text>
            <Text style={styles.step}>4. Tap “Add Bank Account”.</Text>
            <Text style={styles.step}>5. Choose {selectedBank?.name} and verify via SMS.</Text>

            <TouchableOpacity style={styles.gpayBtn} onPress={openGooglePay}>
              <Text style={styles.gpayBtnText}>Open Google Pay</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  // HEADER
  headerWrapper: {
    overflow: "hidden",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerBg: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  headerImage: {
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backBtn: {
    padding: 6,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.8)",
  },
  headerContent: { marginTop: 20 },
  headerTitle: { fontSize: 22, fontWeight: "600", color: "#000" },
  headerSubtitle: {
    fontSize: 13,
    color: "#444",
    marginTop: 6,
    maxWidth: "85%",
  },

  // SEARCH BAR
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    marginHorizontal: 20,
    marginTop: -25,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    zIndex: 10,
  },
  searchInput: { flex: 1, marginHorizontal: 8, color: "#000" },

  // BANKS
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
    marginHorizontal: 15,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    marginTop: 10,
  },
  bankCard: {
    width: "47%",
    backgroundColor: "#F9F9F9",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  bankLogo: { width: 40, height: 40, marginBottom: 8 },
  bankName: { fontSize: 14, fontWeight: "500", textAlign: "center" },

  bankRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  bankLogoSmall: { width: 30, height: 30, marginRight: 12 },
  bankRowText: { fontSize: 15 },

  // MODAL
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    width: "85%",
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "600", marginBottom: 15, textAlign: "center" },
  step: { fontSize: 14, marginVertical: 3, textAlign: "left", width: "100%" },

  gpayBtn: {
    marginTop: 20,
    backgroundColor: "#0077cc",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  gpayBtnText: { color: "#fff", fontWeight: "600", fontSize: 16 },

  closeBtn: {
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  closeBtnText: { color: "#0077cc", fontWeight: "500" },
});
