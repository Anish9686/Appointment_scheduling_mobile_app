import React, { useContext } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Text, Card, Button, Chip } from 'react-native-paper';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { AppointmentContext } from '../../context/AppointmentContext';
import { ThemeContext } from '../../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function AppointmentsScreen() {
  const { appointments, cancelAppointment } = useContext(AppointmentContext);
  const { theme, isDarkMode } = useContext(ThemeContext);

  const handleCancel = (id) => {
    Alert.alert(
      "Cancel Appointment",
      "Are you sure you want to cancel this appointment?",
      [
        { text: "No", style: "cancel" },
        { text: "Yes, Cancel", style: "destructive", onPress: () => cancelAppointment(id) }
      ]
    );
  };

  const renderItem = ({ item, index }) => (
    <Animated.View entering={FadeInDown.delay(index * 150)}>
      <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
        <View style={styles.cardHeader}>
          <Text style={[styles.providerName, { color: theme.colors.text }]}>{item.provider.name}</Text>
          <Chip 
            mode="flat" 
            style={[styles.statusBadge, item.status === 'Cancelled' ? styles.statusCancelled : styles.statusBooked]}
            textStyle={[styles.statusText, item.status === 'Cancelled' && styles.statusTextCancelled]}
          >
            {item.status}
          </Chip>
        </View>
        <View style={styles.detailsRow}>
          <Ionicons name="calendar-outline" size={16} color={theme.colors.accent} />
          <Text style={[styles.detailsText, { color: theme.colors.text }]}>{item.date}</Text>
        </View>
        <View style={styles.detailsRow}>
          <Ionicons name="time-outline" size={16} color={theme.colors.accent} />
          <Text style={[styles.detailsText, { color: theme.colors.text }]}>{item.time}</Text>
        </View>
        
        {item.status !== 'Cancelled' && (
          <Button 
            mode="outlined" 
            onPress={() => handleCancel(item.id)}
            textColor={theme.colors.error}
            style={[styles.cancelBtn, { borderColor: theme.colors.error }]}
          >
            Cancel Appointment
          </Button>
        )}
      </Card>
    </Animated.View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {appointments.length === 0 ? (
        <Animated.View entering={FadeInDown} style={styles.emptyContainer}>
          <Ionicons name="calendar-outline" size={120} color={isDarkMode ? '#374151' : '#E5E7EB'} />
          <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Appointments</Text>
          <Text style={styles.emptySubtitle}>You haven't booked any appointments yet. Head over to the Home screen to explore providers!</Text>
        </Animated.View>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  providerName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusBadge: {
    backgroundColor: '#D1FAE5',
  },
  statusBooked: {
    backgroundColor: '#D1FAE5',
  },
  statusCancelled: {
    backgroundColor: '#FEE2E2',
  },
  statusText: {
    color: '#065F46',
    fontSize: 12,
  },
  statusTextCancelled: {
    color: '#991B1B',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  detailsText: {
    marginLeft: 8,
    fontSize: 14,
  },
  cancelBtn: {
    marginTop: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    marginTop: 24,
    fontSize: 24,
    fontWeight: 'bold',
  },
  emptySubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 24,
  },
});
