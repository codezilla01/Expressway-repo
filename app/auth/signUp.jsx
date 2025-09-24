import { 
  View, 
  StyleSheet, 
  Text, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  Pressable,
  Alert
} from 'react-native';
import React, { useState } from 'react';
import Colors from '@/constant/Colors';
import { useRouter } from 'expo-router';

export default function SignUp() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    if (!fullName || !mobileNo || !email || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required!");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    // ✅ Just for UI demo (no backend connected)
    console.log("Sign Up Clicked:", { fullName, mobileNo, email, password });
    router.push('/dashboard'); 
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('./../../assets/images/express.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Create New Account</Text>

      <TextInput
        style={styles.TextInput}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.TextInput}
        placeholder="Mobile No"
        value={mobileNo}
        onChangeText={setMobileNo}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.TextInput}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.TextInput}
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.TextInput}
        placeholder="Confirm Password"
        value={confirmPassword}
        secureTextEntry
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity onPress={handleSignUp} style={styles.button}>
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text>Already Have an Account?</Text>
        <Pressable onPress={() => router.push('/auth/signIn')}>
          <Text style={styles.link}> Sign In Here</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    alignItems: 'center',
    paddingTop: 50,
    marginTop: 50,
    flex: 1,
    backgroundColor: Colors.WHITE,
    padding: 25,
  },
  logo: {
    width: 200,
    height: 180,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 30,
    fontFamily: 'outfit-bold',
    marginBottom: 10,
  },
  TextInput: {
    borderWidth: 1,
    width: '100%',
    padding: 10,
    fontSize: 18,
    marginTop: 15,
    borderRadius: 8,
  },
  button: {
    padding: 15,
    backgroundColor: Colors.ORANGE,
    width: '100%',
    marginTop: 25,
    borderRadius: 10,
  },
  buttonText: {
    fontFamily: 'outfit',
    fontSize: 20,
    color: Colors.WHITE,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  link: {
    color: Colors.ORANGE,
    fontFamily: 'outfit',
    marginLeft: 5, // ✅ fixed (instead of gap)
  },
});