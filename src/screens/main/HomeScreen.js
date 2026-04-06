import React, { useState, useEffect, useContext } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { Searchbar, Text, Title } from 'react-native-paper';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../services/api';
import ProviderCard from '../../components/ProviderCard';
import SkeletonCard from '../../components/SkeletonCard';
import { ThemeContext } from '../../context/ThemeContext';

export default function HomeScreen({ navigation }) {
  const { theme } = useContext(ThemeContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchProviders = async () => {
    try {
      const data = await api.getProviders();
      setProviders(data);
    } catch (e) {
      console.log('Error fetching providers:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchProviders();
  };

  const filteredProviders = providers.filter(provider => 
    provider.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    provider.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
        <Title style={[styles.title, { color: '#FFF' }]}>Find Your</Title>
        <Title style={[styles.subtitle, { color: '#FFF' }]}>Specialist!</Title>
        
        <Searchbar
          placeholder="Search doctors, categories..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
          inputStyle={styles.searchInput}
          iconColor={theme.colors.primary}
        />
      </View>

      <View style={styles.listContainer}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Top Providers</Text>
        
        {loading && !refreshing ? (
          <View>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </View>
        ) : (
          <FlatList
            data={filteredProviders}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} />
            }
            renderItem={({ item, index }) => (
              <Animated.View entering={FadeInDown.delay(index * 100)}>
                <ProviderCard 
                  provider={item} 
                  onPress={() => navigation.navigate('ProviderDetails', { provider: item })}
                />
              </Animated.View>
            )}
            ListEmptyComponent={() => (
              <Animated.View entering={FadeInDown} style={styles.emptyContainer}>
                <Ionicons name="search-outline" size={80} color={theme.colors.border} />
                <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No results found</Text>
                <Text style={styles.emptySubtitle}>We couldn't find any doctors matching your search.</Text>
              </Animated.View>
            )}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 48,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '300',
  },
  subtitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchbar: {
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    marginBottom: -32, // Overlap effect
    elevation: 4,
  },
  searchInput: {
    fontSize: 14,
  },
  listContainer: {
    flex: 1,
    marginTop: 48,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 32,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 32,
    marginTop: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
    textAlign: 'center',
  },
});
