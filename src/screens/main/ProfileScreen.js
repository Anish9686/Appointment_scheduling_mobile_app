import React, { useContext } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Avatar, Title, Caption, Button, List } from 'react-native-paper';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: logout }
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.headerInfo, { backgroundColor: theme.colors.surface }]}>
        {user?.avatar ? (
          <Avatar.Image size={80} source={{ uri: user.avatar }} style={styles.avatar} />
        ) : (
          <Avatar.Text size={80} label={user?.name?.substring(0, 2).toUpperCase() || 'U'} style={[styles.avatar, { backgroundColor: theme.colors.primary }]} />
        )}
        
        <Title style={[styles.name, { color: theme.colors.text }]}>{user?.name}</Title>
        <Caption style={styles.email}>{user?.email}</Caption>
      </View>

      <View style={[styles.menuWrapper, { backgroundColor: theme.colors.surface }]}>
        <List.Item
          title="Personal Information"
          titleStyle={{ color: theme.colors.text }}
          left={(props) => <List.Icon {...props} icon="account-outline" color={theme.colors.primary} />}
          right={(props) => <List.Icon {...props} icon="chevron-right" color={theme.colors.text} />}
          style={[styles.listItem, { borderBottomColor: theme.colors.border }]}
          onPress={() => navigation.navigate('EditProfile')}
        />
        <List.Item
          title="Settings"
          titleStyle={{ color: theme.colors.text }}
          left={(props) => <List.Icon {...props} icon="cog-outline" color={theme.colors.primary} />}
          right={(props) => <List.Icon {...props} icon="chevron-right" color={theme.colors.text} />}
          style={[styles.listItem, { borderBottomColor: theme.colors.border }]}
          onPress={() => navigation.navigate('Settings')}
        />
        <List.Item
          title="Help & Support"
          titleStyle={{ color: theme.colors.text }}
          left={(props) => <List.Icon {...props} icon="help-circle-outline" color={theme.colors.primary} />}
          right={(props) => <List.Icon {...props} icon="chevron-right" color={theme.colors.text} />}
          style={[styles.listItem, { borderBottomColor: theme.colors.border }]}
          onPress={() => navigation.navigate('HelpSupport')}
        />
      </View>

      <Button 
        mode="outlined" 
        onPress={handleLogout} 
        textColor={theme.colors.error}
        style={[styles.logoutBtn, { borderColor: theme.colors.error, borderRadius: theme.roundness }]}
        icon="logout"
      >
        Logout
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerInfo: {
    alignItems: 'center',
    padding: 32,
  },
  avatar: {
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
  },
  menuWrapper: {
    marginTop: 32,
  },
  listItem: {
    borderBottomWidth: 1,
  },
});
