// src/Navigation/AppStack.tsx
import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomTabNavigator from '../Navigator/BottomTabNavigator';
import SpalshScreen from '../Screens/SpalshScreen';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  const [showOnboarding, setShowOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    const checkOnboarding = async () => {
      const onboarded = await AsyncStorage.getItem('splashSceen');
      setShowOnboarding(onboarded !== 'true');
    };
    checkOnboarding();
  }, []);

  if (showOnboarding === null) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* {showOnboarding && ( */}
      <Stack.Screen name="SpalshScreen" component={SpalshScreen} />
      {/* )} */}
      <Stack.Screen name="MainTabs" component={BottomTabNavigator} />
    </Stack.Navigator>
  );
};

export default AppStack;
