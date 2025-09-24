// app/components/EmailOtpLoginSheet.jsx
import React, { useState, useRef } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
} from "react-native";
import { useRouter } from "expo-router";

export default function EmailOtpLoginSheet({ visible, onClose, onLogin }) {
  const [step, setStep] = useState("email"); // "email" | "otp" | "success"
  const [email, setEmail] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [error, setError] = useState(""); // ✅ Error message state

  const inputRefs = useRef([]);
  const router = useRouter();

  const sendOtp = () => {
    if (!email.trim()) {
      setError("Please enter the email address"); // ✅ Show error
      return;
    }
    setError(""); // ✅ Clear error if valid
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    setStep("otp");
    console.log("OTP sent:", newOtp);
  };

  const verifyOtp = () => {
    if (otpDigits.join("") === generatedOtp) {
      setStep("success");
      onLogin?.(email);

      setTimeout(() => {
        resetSheet();
        onClose();
        router.push("/Payments");
      }, 1500);
    } else {
      alert("Invalid OTP, try again!");
    }
  };

  const resetSheet = () => {
    setStep("email");
    setEmail("");
    setOtpDigits(["", "", "", ""]);
    setError("");
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otpDigits];
    newOtp[index] = text;
    setOtpDigits(newOtp);

    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
    if (!text && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* 🔹 Header */}
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 22 }}>
                Get ₹200* Discount
              </Text>
              <Text style={styles.headerSubtitle}>
                on your first bus ticket booking
              </Text>
            </View>
            <Image
              source={{
                uri: "https://img.icons8.com/ios-filled/50/ffffff/discount.png",
              }}
              style={styles.headerIcon}
            />
          </View>

          {/* 🔹 Body */}
          <View style={styles.body}>
            {step === "email" && (
              <>
                <Text style={styles.loginTitle}>Login / Sign Up</Text>
                <Text style={styles.label}>Email Address*</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />

                {/* ✅ Error message */}
                {error ? <Text style={styles.errorText}> Please enter the email address !!</Text> : null}

                <TouchableOpacity style={styles.loginBtn} onPress={sendOtp}>
                  <Text style={styles.loginBtnText}>
                    Login/Sign Up with OTP
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={onClose}>
                  <Text style={styles.skipText}>Skip for now</Text>
                </TouchableOpacity>
              </>
            )}

            {step === "otp" && (
              <>
                <Text style={styles.loginTitle}>Enter OTP</Text>
                <Text style={styles.label}>
                  OTP sent to <Text style={{ fontWeight: "700" }}>{email}</Text>
                </Text>

                {/* OTP Boxes */}
                <View style={styles.otpRow}>
                  {otpDigits.map((digit, index) => (
                    <TextInput
                      key={index}
                      ref={(ref) => (inputRefs.current[index] = ref)}
                      style={styles.otpBox}
                      keyboardType="numeric"
                      maxLength={1}
                      value={digit}
                      onChangeText={(text) => handleOtpChange(text, index)}
                    />
                  ))}
                </View>

                <TouchableOpacity style={styles.loginBtn} onPress={verifyOtp}>
                  <Text style={styles.loginBtnText}>Verify OTP</Text>
                </TouchableOpacity>

                {/* Back + Resend */}
                <View style={styles.row}>
                  <TouchableOpacity onPress={() => setStep("email")}>
                    <Text style={styles.backText}>⬅ Back</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={sendOtp}>
                    <Text style={styles.resendText}>Resend OTP</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {step === "success" && (
              <View style={{ alignItems: "center", padding: 20 }}>
                <Text style={styles.successText}>✅ Login Successful!</Text>
              </View>
            )}
          </View>

          {/* 🔹 Footer */}
          {step !== "success" && (
            <Text style={styles.footerText}>
              By Logging in, you agree to our{" "}
              <Text style={{ color: "#FF6600" }}>T&C</Text> and{" "}
              <Text style={{ color: "#FF6600" }}>Privacy Policy</Text>
            </Text>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FF6600",
    padding: 16,
  },
  headerSubtitle: {
    color: "#fff",
    fontSize: 12,
    marginTop: 2,
  },
  headerIcon: {
    width: 50,
    height: 50,
  },
  body: {
    padding: 20,
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginBottom: 8,
    fontWeight: "600",
  },
  loginBtn: {
    backgroundColor: "#0075ff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 4,
  },
  loginBtnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  skipText: {
    textAlign: "center",
    color: "gray",
    fontWeight: "600",
    marginTop: 8,
  },
  otpRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    marginTop: 10,
  },
  otpBox: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    width: 50,
    height: 50,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  backText: {
    color: "gray",
    fontWeight: "600",
  },
  resendText: {
    color: "#FF6600",
    fontWeight: "700",
  },
  footerText: {
    textAlign: "center",
    fontSize: 12,
    color: "gray",
    marginBottom: 12,
  },
  successText: {
    fontSize: 18,
    fontWeight: "700",
    color: "green",
  },
});
