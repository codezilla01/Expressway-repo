import { View, 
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

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobileNo, setMobileNo] = useState('');

  const handleSignIn = () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter the details!");
      return;
    }

    // ✅ For now, just demo (no backend connected)
    console.log("Sign In Clicked:", { email, password });

    // Navigate to home tab
    router.push('/(tabs)/home');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('./../../assets/images/express.png')}
        style={styles.logo}
      />

      <Text style={styles.title}> Account Login </Text>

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

      <TouchableOpacity 
        style={styles.button}
        onPress={handleSignIn}>
        <Text style={styles.buttonText}> Sign In </Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text> Don’t have an account?</Text>
        <Pressable onPress={() => router.push('/auth/signUp')}>
          <Text style={styles.link}> Create New Here </Text>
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
    marginLeft: 5,
  },
});
