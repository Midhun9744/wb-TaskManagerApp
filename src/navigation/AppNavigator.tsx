import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {useAuth} from '../context/AuthContext';

import Onboarding from '../screens/onboarding';
import Login from '../screens/login';
import Register from '../screens/register';
import ForgotPassword from '../screens/forgotPassword';
import Home from '../screens/home';
import AddTask from '../screens/addTask';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const {user, loading} = useAuth();
  console.log('Loading:', loading);
console.log('User:', user);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ActivityIndicator
          size="large"
          color="#6C63FF"
        />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>

      {user ? (
        <>
          <Stack.Screen
            name="Home"
            component={Home}
          />

          <Stack.Screen
            name="AddTask"
            component={AddTask}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Onboarding"
            component={Onboarding}
          />

          <Stack.Screen
            name="Login"
            component={Login}
          />

          <Stack.Screen
            name="Register"
            component={Register}
          />

          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPassword}
          />
        </>
      )}

    </Stack.Navigator>
  );
}