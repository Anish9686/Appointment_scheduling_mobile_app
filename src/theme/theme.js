import { DefaultTheme } from 'react-native-paper';

export const theme = {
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
  spacing: {
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  roundness: 12,
};
