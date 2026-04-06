import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import ProviderDetailsScreen from '../screens/details/ProviderDetailsScreen';
import BookingScreen from '../screens/details/BookingScreen';
import ConfirmationScreen from '../screens/details/ConfirmationScreen';
import EditProfileScreen from '../screens/main/profile/EditProfileScreen';
import SettingsScreen from '../screens/main/profile/SettingsScreen';
import HelpSupportScreen from '../screens/main/profile/HelpSupportScreen';
import { ThemeContext } from '../context/ThemeContext';

const Stack = createNativeStackNavigator();

export default function MainNavigator() {
  const { theme } = useContext(ThemeContext);

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen 
        name="MainTabs" 
        component={TabNavigator} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="ProviderDetails" 
        component={ProviderDetailsScreen} 
        options={{ title: 'Provider Profile' }} 
      />
      <Stack.Screen 
        name="Booking" 
        component={BookingScreen} 
        options={{ title: 'Book Appointment' }} 
      />
      <Stack.Screen
        name="Confirmation"
        component={ConfirmationScreen}
        options={{ headerShown: false, presentation: 'fullScreenModal' }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ title: 'Personal Info' }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />
      <Stack.Screen
        name="HelpSupport"
        component={HelpSupportScreen}
        options={{ title: 'Help & Support' }}
      />
    </Stack.Navigator>
  );
}
