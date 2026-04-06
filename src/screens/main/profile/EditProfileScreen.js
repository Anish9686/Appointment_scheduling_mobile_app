import React, { useState, useContext } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { TextInput, Button, Avatar, Snackbar } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { AuthContext } from '../../../context/AuthContext';
import { ThemeContext } from '../../../context/ThemeContext';

export default function EditProfileScreen({ navigation }) {
  const { user, updateProfile } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const [loading, setLoading] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    const result = await updateProfile({ name, avatar });
    setLoading(false);
    
    if (result.success) {
      setSnackbarMessage('Profile updated successfully!');
      setSnackbarVisible(true);
      setTimeout(() => navigation.goBack(), 1500);
    } else {
      setSnackbarMessage(result.error);
      setSnackbarVisible(true);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <View style={styles.avatarContainer}>
          {avatar ? (
            <Avatar.Image size={100} source={{ uri: avatar }} />
          ) : (
            <Avatar.Text size={100} label={name.substring(0, 2).toUpperCase()} style={{ backgroundColor: theme.colors.primary }} />
          )}
          <Button mode="text" onPress={pickImage} style={styles.changePicBtn} labelStyle={{ color: theme.colors.primary }}>
            Change Picture
          </Button>
        </View>

        <TextInput
          label="Full Name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={[styles.input, { backgroundColor: theme.colors.surface }]}
          outlineColor={theme.colors.border}
          activeOutlineColor={theme.colors.primary}
          textColor={theme.colors.text}
        />

        <TextInput
          label="Email (Cannot be changed)"
          value={user?.email}
          mode="outlined"
          disabled
          style={[styles.input, { backgroundColor: theme.colors.surface }]}
          outlineColor={theme.colors.border}
          textColor={theme.colors.text}
        />

        <Button 
          mode="contained" 
          onPress={handleSave} 
          loading={loading}
          disabled={loading}
          style={styles.saveBtn}
          contentStyle={styles.btnContent}
          buttonColor={theme.colors.primary}
        >
          Save Changes
        </Button>
      </View>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    padding: 24,
    flex: 1,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  changePicBtn: {
    marginTop: 8,
  },
  input: {
    marginBottom: 16,
  },
  saveBtn: {
    marginTop: 24,
    borderRadius: 12,
  },
  btnContent: {
    paddingVertical: 8,
  },
});
