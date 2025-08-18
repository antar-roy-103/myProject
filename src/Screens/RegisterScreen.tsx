/* eslint-disable react/jsx-no-duplicate-props */
// RegisterScreen.tsx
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
import IconGoogle from '../../assets/Icon/IconGoogle';
import IconFacebook from '../../assets/Icon/IconFacebook';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../Interface/Nevigate';
import inputHelper from '../Component/Helper/inputHelper';
import PasswordComp from '../Component/HtmlInputs/PasswordComp';
import { useInsertRegistrationMutation } from '../Services/Database/RegistrationApi';
import { addUser } from '../Data/userStorage';
type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;
const RegisterScreen = () => {
  const navigation = useNavigation<AuthNavProp>();
  const [insertRegistration] = useInsertRegistrationMutation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userInput, setUserInput] = useState({
    first_name: '',
    last_name: '',
    mobile_number: '',
    email: '',
    address: '',
    bank_name: '',
    bank_account_number: '',
    ifsc_code: '',
    password: '',
    confirm_password: '',
  });

  const [errors, setErrors] = useState({
    first_name: '',
    last_name: '',
    mobile_number: '',
    email: '',
    address: '',
    password: '',
    confirm_password: '',
  });
  const validate = () => {
    const newErrors: any = {};
    if (!userInput.first_name.trim()) {
      newErrors.first_name = 'Please fill required field';
    }
    if (!userInput.last_name.trim()) {
      newErrors.last_name = 'Please fill required field';
    }
    if (!userInput.mobile_number.trim()) {
      newErrors.mobile_number = 'Please fill required field';
    }
    if (!userInput.email.trim()) {
      newErrors.email = 'Please fill required field';
    }
    if (!userInput.address.trim()) {
      newErrors.address = 'Please fill required field';
    }
    if (!userInput.password.trim()) {
      newErrors.password = 'Please fill required field';
    }

    if (!userInput.confirm_password.trim()) {
      newErrors.confirm_password = 'Please confirm your password';
    } else if (
      userInput.password &&
      userInput.password !== userInput.confirm_password
    ) {
      newErrors.confirm_password = 'Password do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleUserInput = (fieldName: string, value: string) => {
    const tempData = inputHelper(userInput, { [fieldName]: value });
    setUserInput(tempData);
  };
  const handleBlur = () => {
    validate();
  };

  const handleSignup = async () => {
    setIsSubmitted(true);
    setIsSubmitting(true);

    if (!validate()) {
      setIsSubmitting(false);
      return;
    }

    try {
      // const response = await insertRegistration({
      //   first_name: userInput.first_name,
      //   last_name: userInput.last_name,
      //   mobile_number: userInput.mobile_number,
      //   email: userInput.email,
      //   address: userInput.address,
      //   bank_name: userInput.bank_name,
      //   bank_account_number: userInput.bank_account_number,
      //   ifsc_code: userInput.ifsc_code,
      //   password: userInput.password,
      //   confirm_password: userInput.confirm_password,
      // }).unwrap();

      // console.log('Success:', response);
      await addUser(userInput);

      Alert.alert('Success', 'Registration Successful!', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Login'),
        },
      ]);

      setUserInput({
        first_name: '',
        last_name: '',
        mobile_number: '',
        email: '',
        address: '',
        bank_name: '',
        bank_account_number: '',
        ifsc_code: '',
        password: '',
        confirm_password: '',
      });
    } catch (err: any) {
      console.error('Error calling API:', err);

      Alert.alert('Error', err?.data?.message || 'Something went wrong!');
    }

    setIsSubmitting(false);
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

      <Text style={styles.title}>CREATE ACCOUNT</Text>
      {isSubmitted && Object.values(errors).some(error => error) && (
        <View style={styles.error}>
          {Array.from(new Set(Object.values(errors)))
            .filter(Boolean)
            .map((err, index) => (
              <Text key={index} style={styles.errorText}>
                • {err}
              </Text>
            ))}
        </View>
      )}
      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.orText}>Easily Using</Text>
        <View style={styles.divider} />
      </View>

      <View style={styles.socialRow}>
        <TouchableOpacity>
          <IconGoogle />
        </TouchableOpacity>
        <TouchableOpacity>
          <IconFacebook />
        </TouchableOpacity>
      </View>

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.orText}>Or Using Email</Text>
        <View style={styles.divider} />
      </View>

      <View style={styles.inputSection}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={styles.input}
            value={userInput.first_name}
            onChangeText={text => handleUserInput('first_name', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={styles.input}
            value={userInput.last_name}
            onChangeText={text => handleUserInput('last_name', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            keyboardType="email-address"
            style={styles.input}
            value={userInput.email}
            onChangeText={text => handleUserInput('email', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            keyboardType="phone-pad"
            style={styles.input}
            value={userInput.mobile_number}
            onChangeText={text => handleUserInput('mobile_number', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <PasswordComp
            placeholder=""
            name="password"
            placeholderTextColor="#bdbbbb"
            value={userInput.password}
            onChange={text => handleUserInput('password', text)}
            onBlur={handleBlur}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Confirm Password</Text>
          <PasswordComp
            placeholder=""
            name="confirm_password"
            placeholderTextColor="#bdbbbb"
            value={userInput.confirm_password}
            onChange={text => handleUserInput('confirm_password', text)}
            onBlur={handleBlur}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={userInput.address}
            onChangeText={text => handleUserInput('address', text)}
          />
        </View>
        {/* </View> */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bank A/c No</Text>
          <TextInput
            style={styles.input}
            value={userInput.bank_account_number}
            onChangeText={text => handleUserInput('bank_account_number', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bank Name</Text>
          <TextInput
            style={styles.input}
            value={userInput.bank_name}
            onChangeText={text => handleUserInput('bank_name', text)}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>IFSC Code</Text>
          <TextInput
            style={styles.input}
            value={userInput.ifsc_code}
            onChangeText={text => handleUserInput('ifsc_code', text)}
          />
        </View>
      </View>

      <Text style={styles.loginText}>
        Already have an account?{' '}
        <Text
          style={styles.loginLink}
          onPress={() => navigation.navigate('Login')}
        >
          Login
        </Text>
      </Text>

      <TouchableOpacity style={styles.couponBox}>
        <Text style={styles.couponText}>Get your coupon code</Text>
      </TouchableOpacity>

      <Text style={styles.terms}>
        By continuing, you confirm that you are above 18 years of age, and you
        agree to the GS Fashion <Text style={styles.link}>Terms of Use</Text>{' '}
        and <Text style={styles.link}>Privacy Policy</Text>
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={handleSignup}
          disabled={
            isSubmitting ||
            !userInput.first_name.trim() ||
            !userInput.last_name.trim() ||
            !userInput.email.trim() ||
            !userInput.password.trim() ||
            !userInput.confirm_password.trim() ||
            !userInput.mobile_number.trim()
          }
          style={[
            styles.registerButton,
            (isSubmitting ||
              !userInput.first_name.trim() ||
              !userInput.last_name.trim() ||
              !userInput.email.trim() ||
              !userInput.password.trim() ||
              !userInput.confirm_password.trim() ||
              // eslint-disable-next-line react-native/no-inline-styles
              !userInput.mobile_number.trim()) && {
              opacity: 0.5,
            },
          ]}
        >
          <Text style={styles.registerText}>REGISTER</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => {
            setUserInput({
              first_name: '',
              last_name: '',
              mobile_number: '',
              email: '',
              address: '',
              bank_name: '',
              bank_account_number: '',
              ifsc_code: '',
              password: '',
              confirm_password: '',
            });
          }}
        >
          <Text style={styles.cancelText}>CANCEL</Text>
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
  imageContainer: {
    paddingBottom: 30,
    backgroundColor: '#f7f7f7',
  },
  logo: {
    height: 70,
    marginBottom: 20,
    alignSelf: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 15,
    paddingLeft: 10,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 15,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    marginHorizontal: 10,
    color: '#444',
    fontSize: 13,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 30,
    marginVertical: 20,
    alignSelf: 'center',
  },
  socialIcon: {
    height: 40,
    width: 40,
  },
  inputSection: {
    paddingHorizontal: 15,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    marginBottom: 4,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  input: {
    width: '100%',
    borderWidth: 0.6,
    borderRadius: 8,
    padding: 10,
    marginBottom: 2,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  passwordInput: {
    width: '100%',
    borderWidth: 0.6,
    borderRadius: 8,
    padding: 10,
    marginBottom: 2,
  },
  loginText: {
    fontSize: 16,
    marginBottom: 10,
    alignSelf: 'center',
  },
  loginLink: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  couponBox: {
    backgroundColor: '#ffe5e5',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    marginHorizontal: 15,
  },
  couponText: {
    color: '#7d3535ff',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 18,
  },
  terms: {
    fontSize: 13,
    textAlign: 'justify',
    color: '#555',
    marginBottom: 10,
    paddingHorizontal: 15,
  },
  link: {
    textDecorationLine: 'underline',
    color: '#007bff',
  },
  buttonRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  registerButton: {
    flex: 1,
    backgroundColor: '#2958e2',
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#999',
    paddingVertical: 12,
    borderRadius: 8,
  },
  registerText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  error: {
    marginBottom: 20,
  },
  errorText: {
    color: '#f87171',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
});

export default RegisterScreen;
