import React, { useContext } from 'react';
import { View, StyleSheet, Image, ScrollView } from 'react-native';
import { Text, Title, Button, Paragraph } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ThemeContext } from '../../context/ThemeContext';

export default function ProviderDetailsScreen({ route, navigation }) {
  const { theme } = useContext(ThemeContext);
  const { provider } = route.params;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} bounces={false}>
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <Image source={{ uri: provider.image }} style={styles.image} />
      </View>
      
      <Animated.View entering={FadeInDown.delay(200)} style={[styles.content, { backgroundColor: theme.colors.background }]}>
        <View style={styles.titleRow}>
          <Title style={[styles.name, { color: theme.colors.text }]}>{provider.name}</Title>
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={16} color="#FBBF24" />
            <Text style={styles.rating}>{provider.rating}</Text>
          </View>
        </View>
        <Text style={[styles.category, { color: theme.colors.accent }]}>{provider.category}</Text>
        
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface }]}>
            <Ionicons name="people-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.statValue, { color: theme.colors.text }]}>{provider.reviews}+</Text>
            <Text style={styles.statLabel}>Patients</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface }]}>
            <Ionicons name="briefcase-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.statValue, { color: theme.colors.text }]}>10+</Text>
            <Text style={styles.statLabel}>Years Exp</Text>
          </View>
          <View style={[styles.statBox, { backgroundColor: theme.colors.surface }]}>
            <Ionicons name="star-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.statValue, { color: theme.colors.text }]}>{provider.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Title style={[styles.sectionTitle, { color: theme.colors.text }]}>About</Title>
          <Paragraph style={[styles.bio, { color: theme.colors.text }]}>{provider.bio}</Paragraph>
        </View>

        <Button 
          mode="contained" 
          onPress={() => navigation.navigate('Booking', { provider })}
          style={styles.bookButton}
          contentStyle={styles.bookButtonContent}
          buttonColor={theme.colors.primary}
        >
          Book Appointment
        </Button>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  content: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    padding: 24,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  rating: {
    fontWeight: 'bold',
    color: '#92400E',
    marginLeft: 4,
  },
  category: {
    fontSize: 16,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statBox: {
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    lineHeight: 24,
  },
  bookButton: {
    borderRadius: 12,
    marginBottom: 32,
  },
  bookButtonContent: {
    paddingVertical: 8,
  },
});
