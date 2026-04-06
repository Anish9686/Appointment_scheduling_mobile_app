import React, { useContext } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { List, Title, Text, Surface } from 'react-native-paper';
import { ThemeContext } from '../../../context/ThemeContext';

const FAQS = [
  { id: 1, q: "How do I cancel an appointment?", a: "Go to your Appointments tab, find the active booking, and hit Cancel." },
  { id: 2, q: "Is there a cancelation fee?", a: "Cancellations made 24 hours prior are completely free of charge." },
  { id: 3, q: "Can I change my profile picture?", a: "Yes, go to Personal Information inside the Profile tab." },
  { id: 4, q: "I found a bug!", a: "Please contact support@bookingplatform.com and our recruiting engineering team will be right on it." },
];

export default function HelpSupportScreen() {
  const { theme } = useContext(ThemeContext);

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title style={[styles.header, { color: theme.colors.text }]}>Frequently Asked Questions</Title>
      
      <Surface style={[styles.surface, { backgroundColor: theme.colors.surface }]} elevation={2}>
        <List.AccordionGroup>
          {FAQS.map(faq => (
            <List.Accordion
              key={faq.id}
              title={faq.q}
              id={faq.id}
              titleStyle={{ color: theme.colors.text }}
              style={{ backgroundColor: theme.colors.surface }}
            >
              <View style={[styles.answerContainer, { backgroundColor: theme.colors.background }]}>
                <Text style={{ color: theme.colors.text }}>{faq.a}</Text>
              </View>
            </List.Accordion>
          ))}
        </List.AccordionGroup>
      </Surface>

      <View style={styles.contactFooter}>
        <Text style={{ color: theme.colors.accent, textAlign: 'center' }}>
          Still need help? Reach us at 1-800-BOOKING
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 16,
    fontWeight: 'bold',
  },
  surface: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  answerContainer: {
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E7EB',
  },
  contactFooter: {
    marginTop: 32,
    marginBottom: 32,
  },
});
