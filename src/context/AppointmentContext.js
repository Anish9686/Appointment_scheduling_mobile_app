import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from './AuthContext';
import { api } from '../services/api';

export const AppointmentContext = createContext();

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      loadAppointments();
    } else {
      setAppointments([]);
    }
  }, [user]);

  const loadAppointments = async () => {
    try {
      const stored = await AsyncStorage.getItem(`appointments_${user.id}`);
      if (stored) {
        setAppointments(JSON.parse(stored));
      }
    } catch (e) {
      console.log('Error loading appointments:', e);
    }
  };

  const bookAppointment = async (provider, date, time) => {
    try {
      // Simulate network request
      await api.bookAppointment(provider.id, date, time);

      const newAppointment = {
        id: Math.random().toString(),
        provider,
        date,
        time,
        status: 'Booked',
        createdAt: new Date().toISOString(),
      };
      
      const updated = [...appointments, newAppointment];
      setAppointments(updated);
      await AsyncStorage.setItem(`appointments_${user.id}`, JSON.stringify(updated));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      // In a real app we would call: await api.cancelAppointment(appointmentId);
      const updated = appointments.map(app => 
        app.id === appointmentId ? { ...app, status: 'Cancelled' } : app
      );
      setAppointments(updated);
      await AsyncStorage.setItem(`appointments_${user.id}`, JSON.stringify(updated));
      return { success: true };
    } catch (e) {
      return { success: false, error: 'Error cancelling appointment' };
    }
  };

  return (
    <AppointmentContext.Provider value={{ appointments, bookAppointment, cancelAppointment }}>
      {children}
    </AppointmentContext.Provider>
  );
};
