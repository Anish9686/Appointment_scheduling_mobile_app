import React, { useContext } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { AppointmentProvider } from './src/context/AppointmentContext';
import { ThemeProvider, ThemeContext } from './src/context/ThemeContext';
import AppNavigator from './src/navigation/AppNavigator';

// Separate wrapper to consume ThemeContext within PaperProvider
const PaperThemeWrapper = ({ children }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <PaperProvider theme={theme}>
      {children}
    </PaperProvider>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <PaperThemeWrapper>
          <AuthProvider>
            <AppointmentProvider>
              <AppNavigator />
            </AppointmentProvider>
          </AuthProvider>
        </PaperThemeWrapper>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
