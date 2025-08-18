/* eslint-disable @typescript-eslint/no-shadow */
/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import CountryPicker, { CountryCode } from 'react-native-country-picker-modal';
import IconGoogle from '../../assets/Icon/IconGoogle';
import IconFacebook from '../../assets/Icon/IconFacebook';
import DropdownIcon from '../../assets/Icon/DropdownIcon';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../Interface/Nevigate';
import AsyncStorage from '@react-native-async-storage/async-storage';
type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;
const LoginByPhoneScreen = () => {
  const navigation = useNavigation<AuthNavProp>();
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryCode, setCountryCode] = useState<CountryCode>('IN');
  const [callingCode, setCallingCode] = useState('+91');
  const checkIfUserExists = async (phone: string) => {
    try {
      const storedUsers = await AsyncStorage.getItem('app_users');

      const users = storedUsers ? JSON.parse(storedUsers) : [];

      const user = users.find((u: any) => u.mobile_number === phone.trim());

      if (user) {
        // Navigate to OTP screen if user found
        navigation.navigate('OtpScreen', { phone: phone.trim() });
      } else {
        Alert.alert('User Not Found', 'This mobile number is not registered.');
      }
    } catch (err) {
      console.error('Error checking user:', err);
      Alert.alert('Error', 'Something went wrong. Try again.');
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/Image/logo.jpeg')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* LOGIN Heading */}
      <Text style={styles.heading}>LOGIN</Text>

      {/* Divider and social login */}
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>Easily Using</Text>
        <View style={styles.line} />
      </View>

      {/* Google & Facebook Login */}
      <View style={styles.socialRow}>
        <TouchableOpacity>
          <IconGoogle />
        </TouchableOpacity>
        <TouchableOpacity>
          <IconFacebook />
        </TouchableOpacity>
      </View>

      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <Text style={styles.dividerText}>Or Using Email</Text>
        <View style={styles.line} />
      </View>

      {/* <View style={styles.inputSection}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="+91"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View> */}
      <View style={styles.inputSection}>
        <Text style={styles.label}>Phone Number</Text>
        <View style={styles.phoneInput}>
          <CountryPicker
            countryCode={countryCode}
            withFlag
            withFilter
            withCallingCode
            withEmoji
            onSelect={(country: {
              cca2: CountryCode;
              callingCode: string[];
            }) => {
              setCountryCode(country.cca2);
              setCallingCode(`+${country.callingCode[0]}`);
            }}
          />
          <DropdownIcon />
          <Text style={styles.separator}>|</Text>
          <Text style={styles.callingCode}>{callingCode}</Text>
          <TextInput
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>
      </View>
      <TouchableOpacity>
        <Text style={styles.link}>Use Email-ID</Text>
      </TouchableOpacity>

      {/* Terms Text */}
      <Text style={styles.termsText}>
        By continuing, you confirm that you are above 18 years of age, and you
        agree to the GS Fashion{' '}
        <Text style={styles.linkText}>Terms of Use</Text> and{' '}
        <Text style={styles.linkText}>Privacy Policy</Text>
      </Text>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={() => {
            checkIfUserExists(phone);
          }}
          disabled={isSubmitting || !phone.trim()}
          style={[
            styles.loginButton,
            (isSubmitting || phone.trim().length <= 9) && {
              opacity: 0.5,
            },
          ]}
        >
          <Text style={styles.loginButtonText}>LOGIN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>CANCEL</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Links */}
      <View style={styles.bottomLinks}>
        <TouchableOpacity>
          <Text style={styles.bottomLink}>Forgot Password</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.bottomLink}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 10,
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
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginVertical: 15,
    paddingLeft: 10,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    marginBottom: 15,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#aaa',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: '#888',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 15,
  },
  icon: {
    width: 40,
    height: 40,
    marginHorizontal: 10,
  },
  inputSection: {
    paddingHorizontal: 15,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  callingCode: {
    fontSize: 16,
    marginHorizontal: 4,
    color: '#000',
  },

  numberInput: {
    flex: 1,
    padding: 10,
    paddingLeft: 15,
    fontSize: 16,
  },
  separator: {
    marginHorizontal: 6,
    color: '#ccc',
    fontSize: 18,
  },
  link: {
    color: '#2141a0ff',
    fontWeight: '500',
    alignSelf: 'flex-end',
    marginVertical: 10,
    paddingRight: 15,
    fontSize: 18,
  },
  termsText: {
    fontSize: 13,
    textAlign: 'justify',
    color: '#555',
    marginBottom: 10,
    paddingHorizontal: 15,
    marginTop: 120,
  },
  linkText: {
    color: '#0056ff',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 90,
    paddingHorizontal: 15,
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#3064ff',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#ccc',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelButtonText: {
    color: '#333',
    fontWeight: 'bold',
  },
  bottomLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    paddingHorizontal: 15,
  },
  bottomLink: {
    color: '#d35d00',
    fontWeight: 'bold',
  },
});

export default LoginByPhoneScreen;
