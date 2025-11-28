// screens/OtpScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';


const OtpScreen = ({  }) => {
  const [timer, setTimer] = useState(30);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.logo}>MICRO CLINIC</Text>
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.subtitle}>
        A 6-digit code has been sent to {'\n'}
        <Text style={styles.phone}>+91 1234567890</Text>
      </Text>


      <View style={styles.timerWrapper}>
        <Text>00:{timer < 10 ? `0${timer}` : timer}</Text>
        <TouchableOpacity>
          <Text style={styles.resend}>Resend OTP</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginVertical: 12,
  },
  phone: {
    fontWeight: 'bold',
  },
  otpContainer: {
    width: '80%',
    height: 100,
    alignSelf: 'center',
  },
  underlineStyleBase: {
    width: 40,
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#999',
    color: '#000',
    textAlign: 'center',
  },
  underlineStyleHighLighted: {
    borderColor: '#000',
  },
  timerWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 24,
  },
  resend: {
    fontWeight: 'bold',
  },
});
