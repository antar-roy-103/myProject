import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { enableScreens } from 'react-native-screens';
import { AuthProvider } from './src/Context/AuthContext';
import RootNavigator from './src/Navigator/RootNavigator';
import { Provider } from 'react-redux';
import { store } from './src/Store/Redux/Store';
enableScreens();

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </Provider>
  );
}
