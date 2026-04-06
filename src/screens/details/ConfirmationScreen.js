import React, { useContext, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Text, Button, Surface } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown, BounceIn } from 'react-native-reanimated';
import { ThemeContext } from '../../context/ThemeContext';

export default function ConfirmationScreen({ route, navigation }) {
  const { theme } = useContext(ThemeContext);
  const { provider, date, time } = route.params;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Animated.View entering={BounceIn.delay(300)} style={styles.iconContainer}>
        <Ionicons name="checkmark-circle" size={100} color={theme.colors.success} />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(500)} style={styles.content}>
        <Title style={[styles.title, { color: theme.colors.text }]}>Booking Confirmed!</Title>
        <Text style={[styles.subtitle, { color: '#6B7280' }]}>
          Your appointment has been successfully scheduled.
        </Text>

        <Surface style={[styles.card, { backgroundColor: theme.colors.surface }]} elevation={2}>
          <Text style={[styles.detailLabel, { color: theme.colors.primary }]}>Doctor</Text>
          <Text style={[styles.detailValue, { color: theme.colors.text }]}>{provider.name}</Text>
          
          <View style={styles.row}>
            <View style={styles.col}>
              <Text style={[styles.detailLabel, { color: theme.colors.primary }]}>Date</Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>{date}</Text>
            </View>
            <View style={styles.col}>
              <Text style={[styles.detailLabel, { color: theme.colors.primary }]}>Time</Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>{time}</Text>
            </View>
          </View>
        </Surface>

        <Button 
          mode="contained" 
          onPress={() => navigation.navigate('MainTabs', { screen: 'Appointments' })}
          style={styles.doneBtn}
          contentStyle={{ paddingVertical: 8 }}
          buttonColor={theme.colors.primary}
        >
          View Appointments
        </Button>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  content: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    width: '100%',
    padding: 24,
    borderRadius: 16,
    marginBottom: 32,
  },
  detailLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
  },
  col: {
    flex: 1,
  },
  doneBtn: {
    width: '100%',
    borderRadius: 12,
  },
});
