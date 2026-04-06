import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DefaultTheme, MD3DarkTheme } from 'react-native-paper';

export const ThemeContext = createContext();

// Light Theme
export const lightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#0D9488', // Teal 600
    accent: '#0F766E', // Teal 700
    background: '#F3F4F6', // Gray 100
    surface: '#FFFFFF',
    text: '#1F2937', // Gray 800
    error: '#EF4444',
    success: '#10B981',
    border: '#E5E7EB',
  },
  spacing: { s: 8, m: 16, l: 24, xl: 32 },
  roundness: 12,
};

// Dark Theme
export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#2DD4BF', // Teal 400
    accent: '#14B8A6', // Teal 500
    background: '#111827', // Gray 900
    surface: '#1F2937', // Gray 800
    text: '#F9FAFB', // Gray 50
    error: '#F87171',
    success: '#34D399',
    border: '#374151',
  },
  spacing: { s: 8, m: 16, l: 24, xl: 32 },
  roundness: 12,
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const storedTheme = await AsyncStorage.getItem('isDarkMode');
      if (storedTheme !== null) {
        setIsDarkMode(JSON.parse(storedTheme));
      }
    } catch (e) {
      console.log('Error loading theme preference:', e);
    }
  };

  const toggleTheme = async () => {
    const newThemeMode = !isDarkMode;
    setIsDarkMode(newThemeMode);
    await AsyncStorage.setItem('isDarkMode', JSON.stringify(newThemeMode));
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};
