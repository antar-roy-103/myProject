/* eslint-disable react-native/no-inline-styles */
// src/Navigation/RootNavigator.tsx
import React, {useEffect, useState} from 'react';
import {ActivityIndicator, View} from 'react-native';
import {useAuth} from '../Context/AuthContext';
import AuthStack from '../Stack/AuthStack';
import AppStack from '../Stack/AppStack';

const RootNavigator = () => {
  const {user, isLoading} = useAuth();
  console.log({user});
  const [initialRoute, setInitialRoute] = useState<'Register' | 'Login'>('Register');

  useEffect(() => {
    if (user === null) {
      setInitialRoute('Register');
    } else {
      setInitialRoute('Login');
    }
  }, [user]);

  if (isLoading) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return user ? <AppStack /> : <AuthStack initialRoute={initialRoute} />;
};

export default RootNavigator;
