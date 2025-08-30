// In App.js in a new project

import * as React from 'react';
import { useEffect, useState, useRef } from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/api/firebaseConfig';
import HomeScreen from './src/pages/Home';
import LoginScreen from './src/pages/Login';
import GlobalStyles from './assets/global/globalStyle';


const Stack = createNativeStackNavigator();

function RootStack() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigationRef = useRef();

  // Monitor authentication state with Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log('Auth state changed:', user ? user.email : 'No user');
      const wasAuthenticated = isAuthenticated;
      setIsAuthenticated(!!user);
      setIsLoading(false);

      // Navigate based on auth state change
      if (navigationRef.current && !isLoading) {
        if (user && !wasAuthenticated) {
          // User just logged in
          navigationRef.current.navigate('Home');
        } else if (!user && wasAuthenticated) {
          // User just logged out
          navigationRef.current.navigate('Login');
        }
      }
    });

    // Cleanup subscription on unmount
    return unsubscribe;
  }, [isAuthenticated, isLoading]);

  // Show loading screen while checking auth state
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName={isAuthenticated ? "Home" : "Login"}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <RootStack />
  );
}
