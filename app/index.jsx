import { Image, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Colors from '../constant/Colors';
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.WHITE,
      }}
    >
      <Image
        source={require('./../assets/images/Page.png')}
        style={{
          width: '100%',
          height: 300,
          marginTop: 90,
        }}
      />

      <View
        style={{
          padding: 25,
          backgroundColor: Colors.ORANGE,
          height: '100%',
          borderTopLeftRadius: 35,
          borderTopRightRadius: 35,
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: 'bold',
            textAlign: 'center',
            color: Colors.WHITE,
            fontFamily: 'outfit-bold',
          }}
        >
          Welcome to Express Way 
        </Text>

        <Text
          style={{
            fontSize: 20,
            color: Colors.WHITE,
            marginTop: 20,
            textAlign: 'center',
            fontFamily: 'outfit',
          }}
        >
          Explore your journey, your seat is just a tap away! 🚍💨
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/auth/signUp')}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color: Colors.BLACK,
              },
            ]}
          >
            Get Started
          </Text>
        </TouchableOpacity>


        <TouchableOpacity
          onPress={() => router.push('/auth/userDashboard')} // Redirect guest to dashboard
          style={[
            styles.button,
            {
              backgroundColor: Colors.ORANGE,
              borderWidth: 1,
              borderColor: Colors.WHITE,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          <Ionicons name="person-outline" size={20} color={Colors.WHITE} style={{ marginRight: 8 }} />
          <Text style={styles.buttonText}>Continue as Guest</Text>
        </TouchableOpacity>

        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 15,
    backgroundColor: Colors.WHITE,
    marginTop: 20,
    borderRadius: 10,
    fontFamily: 'outfit',
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 20,
    fontFamily: 'outfit',
  },
});
