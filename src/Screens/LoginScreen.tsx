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
import IconGoogle from '../../assets/Icon/IconGoogle';
import IconFacebook from '../../assets/Icon/IconFacebook';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../Interface/Nevigate';
import inputHelper from '../Component/Helper/inputHelper';
import PasswordComp from '../Component/HtmlInputs/PasswordComp';
import { useInsertLoginMutation } from '../Services/Database/LoginApi';
import { getUser } from '../Data/userStorage';
import { useAuth } from '../Context/AuthContext';
type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;
import { useDispatch } from 'react-redux';
import { setUser } from '../Storage/Redux/Slice/userSlice';

const LoginScreen = () => {
  const { login } = useAuth();
  const dispatch = useDispatch();
  const navigation = useNavigation<AuthNavProp>();
  const [insertLogin] = useInsertLoginMutation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userInput, setUserInput] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const handleUserInput = (fieldName: string, value: string) => {
    const tempData = inputHelper(userInput, { [fieldName]: value });
    setUserInput(tempData);
  };

  const validate = () => {
    const newErrors: any = {};
    if (!userInput.email.trim()) {
      newErrors.email = 'Please fill required field';
    }
    if (!userInput.password.trim()) {
      newErrors.password = 'Please fill required field';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = () => {
    validate();
  };
  const handleLogin = async () => {
    setIsSubmitted(true);
    setIsSubmitting(true);

    if (!validate()) {
      setIsSubmitting(false);
      return;
    }

    try {
      // const response = await insertLogin({
      //   email: userInput.email,
      //   password: userInput.password,
      // }).unwrap();

      // console.log('Success:', response);
      const user = await getUser(userInput.email);
      console.log(user);

      if (!user) {
        Alert.alert('error', 'User does not Exist', [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login'),
          },
        ]);
        setIsSubmitting(false);
        return;
      }
      if (user.password !== userInput.password) {
        Alert.alert('error', 'Incorrect password!', [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login'),
          },
        ]);
        setIsSubmitting(false);
        return;
      }
      if (user && user.password === userInput.password) {
        setIsSubmitting(true);
        setTimeout(async () => {
          setUserInput({ email: '', password: '' });
          setIsSubmitting(false);
          await login(user);
          dispatch(setUser({ email: user.email }));
          navigation.replace('Home');
  
        }, 100);
        return;
      }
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

      <Text style={styles.title}>LOGIN</Text>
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
          <Text style={styles.label}>Email</Text>
          <TextInput
            keyboardType="email-address"
            style={styles.input}
            value={userInput.email}
            onChangeText={text => handleUserInput('email', text)}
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
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('LoginByPhone')}>
        <Text style={styles.phoneLogin}>Use Phone Number</Text>
      </TouchableOpacity>

      <Text style={styles.terms}>
        By continuing, you confirm that you are above 18 years of age, and you
        agree to the GS Fashion <Text style={styles.link}>Terms of Use</Text>{' '}
        and <Text style={styles.link}>Privacy Policy</Text>
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          onPress={handleLogin}
          disabled={
            isSubmitting ||
            !userInput.email.trim() ||
            !userInput.password.trim()
          }
          style={[
            styles.loginButton,
            (isSubmitting ||
              !userInput.email.trim() ||
              !userInput.password.trim()) && {
              opacity: 0.5,
            },
          ]}
        >
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton}>
          <Text style={styles.cancelText}>CANCEL</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomLinks}>
        <TouchableOpacity>
          <Text style={styles.bottomLinkText}>Forgot Password</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.bottomLinkText}>Create Account</Text>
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
    marginVertical: 12,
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
    justifyContent: 'center',
    gap: 20,
    marginBottom: 15,
  },
  socialIcon: {
    height: 40,
    width: 40,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  inputSection: {
    paddingHorizontal: 15,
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
  },
  passwordInput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 20,
  },
  phoneLogin: {
    color: '#2141a0ff',
    fontWeight: '500',
    alignSelf: 'flex-end',
    marginVertical: 10,
    paddingRight: 15,
    fontSize: 18,
  },
  terms: {
    fontSize: 13,
    textAlign: 'justify',
    color: '#555',
    marginBottom: 10,
    paddingHorizontal: 15,
    marginTop: 100,
  },
  link: {
    textDecorationLine: 'underline',
    color: '#007bff',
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
  loginText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  cancelText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
  },
  bottomLinks: {
    marginTop: 20,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  bottomLinkText: {
    fontSize: 13,
    color: '#a80000',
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

export default LoginScreen;
