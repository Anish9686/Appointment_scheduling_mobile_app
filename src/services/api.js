import { PROVIDERS, MOCK_USER } from '../data/dummyData';

// Simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  login: async (email, password) => {
    await delay(1000);
    // Simulate error randomly (for robustness) or just simple logic
    if (email === MOCK_USER.email && password === MOCK_USER.password) {
      return { id: MOCK_USER.id, name: MOCK_USER.name, email: MOCK_USER.email, avatar: null };
    }
    throw new Error('Invalid credentials');
  },

  signup: async (name, email, password) => {
    await delay(1000);
    return { id: Math.random().toString(), name, email, avatar: null };
  },

  getProviders: async () => {
    await delay(1500);
    return PROVIDERS;
  },

  bookAppointment: async (providerId, date, time) => {
    await delay(1000);
    // Random failure for demo purposes
    if (Math.random() > 0.95) {
      throw new Error('Network error. Failed to book appointment.');
    }
    return { success: true };
  },

  updateProfile: async (userData) => {
    await delay(1000);
    return { ...userData }; // Simulated back-echo of update
  }
};
