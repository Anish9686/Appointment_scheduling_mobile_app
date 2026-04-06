import React, { useState, useContext } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { Text, Title, Button, Chip, Snackbar } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { AppointmentContext } from '../../context/AppointmentContext';
import { ThemeContext } from '../../context/ThemeContext';

export default function BookingScreen({ route, navigation }) {
  const { provider } = route.params;
  const { bookAppointment } = useContext(AppointmentContext);
  const { theme } = useContext(ThemeContext);
  
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const formattedDate = date.toISOString().split('T')[0];

  const handleDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === 'ios'); // Keep picker open on iOS typically, but button is better
    setDate(currentDate);
  };

  const handleBooking = async () => {
    if (!selectedTime) {
      setSnackbarMessage('Please select a time slot first.');
      setSnackbarVisible(true);
      return;
    }

    setLoading(true);
    const result = await bookAppointment(provider, formattedDate, selectedTime);
    setLoading(false);

    if (result.success) {
      navigation.navigate('Confirmation', { provider, date: formattedDate, time: selectedTime });
    } else {
      setSnackbarMessage(result.error);
      setSnackbarVisible(true);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Title style={[styles.title, { color: theme.colors.text }]}>Select Date</Title>
        
        <Button 
          mode="outlined" 
          icon="calendar" 
          onPress={() => setShowDatePicker(true)}
          style={styles.datePickerBtn}
          textColor={theme.colors.text}
        >
          {date.toDateString()}
        </Button>

        {showDatePicker && (
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            mode="date"
            is24Hour={true}
            display="default"
            onChange={handleDateChange}
            minimumDate={new Date()}
          />
        )}
        {showDatePicker && Platform.OS === 'ios' && (
          <Button onPress={() => setShowDatePicker(false)}>Done</Button>
        )}

        <Title style={[styles.title, { color: theme.colors.text, marginTop: 32 }]}>Available Slots</Title>
        <View style={styles.slotsGrid}>
          {provider.availableSlots.map((time, index) => (
            <Chip
              key={index}
              selected={selectedTime === time}
              onPress={() => setSelectedTime(time)}
              style={[styles.slotBadge, selectedTime === time ? { backgroundColor: theme.colors.primary } : { backgroundColor: theme.colors.surface }]}
              textStyle={selectedTime === time ? { color: theme.colors.surface } : { color: theme.colors.text }}
            >
              {time}
            </Chip>
          ))}
        </View>

        <Button 
          mode="contained" 
          onPress={handleBooking}
          style={styles.bookBtn}
          contentStyle={styles.bookBtnContent}
          disabled={!selectedTime || loading}
          loading={loading}
          buttonColor={theme.colors.primary}
        >
          Confirm Appointment
        </Button>
      </View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={{ backgroundColor: theme.colors.error }}
      >
        {snackbarMessage}
      </Snackbar>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  datePickerBtn: {
    paddingVertical: 8,
    borderRadius: 12,
    borderColor: '#D1D5DB',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 32,
  },
  slotBadge: {
    margin: 8,
    elevation: 1,
  },
  bookBtn: {
    marginTop: 32,
    borderRadius: 12,
  },
  bookBtnContent: {
    paddingVertical: 8,
  },
});
