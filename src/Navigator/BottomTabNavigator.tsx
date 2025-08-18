/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';
import CategoryStack from '../Stack/CategoryStack';
import ProfileScreen from '../Stack/ProfileScreen';
import CartStack from '../Stack/CartStack';
import HomeStack from '../Stack/CartStack';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }: any) => ({
        // eslint-disable-next-line react/no-unstable-nested-components
        tabBarIcon: () => {
          switch (route.name) {
            case 'Home':
              return (
                <Image
                  source={require('../../assets/Image/ft-home.png')}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
              );
            case 'Category':
              return (
                <Image
                  source={require('../../assets/Image/ft-cate.png')}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
              );
            case 'Cart':
              return (
                <Image
                  source={require('../../assets/Image/ft-bag.png')}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
              );
            case 'My Account':
              return (
                <Image
                  source={require('../../assets/Image/ft-acct.png')}
                  style={{ width: 24, height: 24 }}
                  resizeMode="contain"
                />
              );
            default:
              return null;
          }
        },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#aaa',
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: '600',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Category" component={CategoryStack} />
      <Tab.Screen name="Cart" component={CartStack} />
      <Tab.Screen name="My Account" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
