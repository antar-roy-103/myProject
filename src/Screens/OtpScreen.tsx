// OtpScreen.tsx
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useRef, useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Interface/Nevigate';
type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;

const MAX_ATTEMPTS = 3;
const CORRECT_OTP = '123456';

const OtpScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<AuthNavProp>();
  const { phone }: any = route.params;

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [attempts, setAttempts] = useState(0);

  const inputRefs = useRef<TextInput[]>([]);

  const handleChange = (value: string, index: number) => {
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }

    if (updatedOtp.every(d => d !== '')) {
      handleVerify(updatedOtp.join(''));
    }
  };

  const handleVerify = (enteredOtp: string) => {
    if (enteredOtp === CORRECT_OTP) {
      navigation.replace('Home');
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= MAX_ATTEMPTS) {
        Alert.alert(
          'Blocked',
          'You have exceeded the maximum number of attempts.',
        );
    
      } else {
        Alert.alert(
          'Error',
          `Incorrect OTP. Attempt ${newAttempts} of ${MAX_ATTEMPTS}`,
        );
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0].focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/Image/logo.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.heading}>
        Please enter the verification code sent to +91-{phone}
      </Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={ref => (inputRefs.current[index] = ref!)}
            value={digit}
            onChangeText={value => handleChange(value, index)}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
          />
        ))}
      </View>

      <Text style={styles.tryingText}>Trying to Auto Capture</Text>

      <TouchableOpacity>
        <Text style={styles.resendText}>Resend code</Text>
      </TouchableOpacity>

      <View style={styles.bottom}>
        <TouchableOpacity
          style={styles.verifyButton}
          onPress={() => handleVerify(otp.join(''))}
        >
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    paddingBottom: 30,
    backgroundColor: '#f7f7f7',
  },
  logo: {
    width: 160,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
  },
  middle: {
    flex: 1,
  },

  heading: {
    textAlign: 'justify',
    fontSize: 16,
    marginBottom: '40%',
    color: '#333',
    padding: 20,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 10,
    paddingHorizontal: 30,
  },
  otpInput: {
    width: 40,
    height: 50,
    borderBottomWidth: 2,
    borderColor: '#4A4AFF',
    textAlign: 'center',
    fontSize: 18,
    backgroundColor: '#faf3f3ff',
  },
  tryingText: {
    // textAlign: 'center',
    marginTop: 10,
    color: 'gray',
    paddingLeft: 50,
  },
  resendText: {
    textAlign: 'right',
    color: '#4A4AFF',
    marginTop: 8,
    paddingRight: 50,
  },
  bottom: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#f7f7f7',
  },

  verifyButton: {
    backgroundColor: '#4A4AFF',
    padding: 15,
    borderRadius: 6,
    marginTop: 40,
    alignItems: 'center',
  },
  verifyText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default OtpScreen;
