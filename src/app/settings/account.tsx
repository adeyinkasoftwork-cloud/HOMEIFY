import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { useTheme } from '@/core/theme/ThemeContext';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/auth-store';

export default function AccountScreen() {
  const { colors, spacing } = useTheme();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [avatar, setAvatar] = useState(user?.avatar ?? '');

  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!res.canceled && res.assets[0]) setAvatar(res.assets[0].uri);
  };

  const save = () => {
    updateProfile({ firstName, lastName, phone, username, avatar });
    Alert.alert('Saved', 'Account updated successfully');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Account" />
      <View style={{ padding: spacing.lg, alignItems: 'center' }}>
        <Pressable onPress={pickImage}>
          <Image source={{ uri: avatar || 'https://i.pravatar.cc/150?u=acc' }} style={[styles.avatar, { borderColor: colors.primary }]} />
          <Text style={{ color: colors.primary, marginTop: 8, fontFamily: 'Inter_600SemiBold' }}>Change Photo</Text>
        </Pressable>
      </View>
      <View style={{ padding: spacing.lg, paddingTop: 0 }}>
        <Input label="First Name" value={firstName} onChangeText={setFirstName} />
        <Input label="Last Name" value={lastName} onChangeText={setLastName} />
        <Input label="Username" value={username} onChangeText={setUsername} autoCapitalize="none" />
        <Input label="Email" value={user?.email ?? ''} editable={false} />
        <Input label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Button title="Save Changes" onPress={save} fullWidth />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3 },
});
