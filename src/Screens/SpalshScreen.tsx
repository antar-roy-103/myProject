import React, {useEffect} from 'react';
import {Image, ImageBackground, StyleSheet, StatusBar} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import { RootStackParamList } from '../Interface/Nevigate';


type AuthNavProp = NativeStackNavigationProp<RootStackParamList>;

const SplashScreen = () => {
  const navigation = useNavigation<AuthNavProp>();

  useEffect(() => {
    const timeout = setTimeout(() => {
      navigation.navigate('MainTabs');
    }, 3000);
    return () => clearTimeout(timeout);
  }, [navigation]);

  return (
    <ImageBackground
      style={styles.container}
      resizeMode="cover">
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      <Image
        source={require('../../assets/Image/logo.jpeg')}
        style={styles.logo}
      />
    </ImageBackground>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
  },
});
