import React, { useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Surface, List, Switch, Text, Divider, Snackbar } from 'react-native-paper';
import { ThemeContext } from '../../../context/ThemeContext';
import * as Notifications from 'expo-notifications';

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme, theme } = useContext(ThemeContext);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const toggleNotifications = async () => {
    if (!notificationsEnabled) {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        alert('You need to enable permissions in settings.');
        return;
      }
      setNotificationsEnabled(true);
      setSnackbarVisible(true);
      
      // Schedule a mock notification 5 secs later
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Setup Complete 🚀",
          body: "Push notifications are now working beautifully!",
        },
        trigger: { seconds: 5 },
      });
    } else {
      setNotificationsEnabled(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Surface style={[styles.surface, { backgroundColor: theme.colors.surface }]} elevation={2}>
        <List.Item
          title="Dark Mode"
          description="Toggle the application theme"
          titleStyle={{ color: theme.colors.text }}
          descriptionStyle={{ color: '#9CA3AF' }}
          left={() => <List.Icon icon="moon-waning-crescent" color={theme.colors.primary} />}
          right={() => (
            <Switch 
              value={isDarkMode} 
              onValueChange={toggleTheme} 
              color={theme.colors.primary} 
            />
          )}
        />
        <Divider style={{ backgroundColor: theme.colors.border }} />
        <List.Item
          title="Push Notifications"
          description="Receive reminders for bookings"
          titleStyle={{ color: theme.colors.text }}
          descriptionStyle={{ color: '#9CA3AF' }}
          left={() => <List.Icon icon="bell-ring-outline" color={theme.colors.primary} />}
          right={() => (
            <Switch 
              value={notificationsEnabled} 
              onValueChange={toggleNotifications} 
              color={theme.colors.primary} 
            />
          )}
        />
      </Surface>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: theme.colors.success }}
      >
        Notifications enabled! Check your status bar in 5 seconds.
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  surface: {
    borderRadius: 12,
    overflow: 'hidden',
  },
});
