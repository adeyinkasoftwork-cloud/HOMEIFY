import { Alert, Modal, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

import { useTheme } from '@/core/theme/ThemeContext';
import type { Property } from '@/core/types';

interface ShareSheetProps {
  visible: boolean;
  property: Property | null;
  onClose: () => void;
}

const OPTIONS = [
  { id: 'copy', label: 'Copy Link', icon: 'link' as const },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp' as const },
  { id: 'share', label: 'More Options', icon: 'share-social' as const },
  { id: 'pdf', label: 'Save as PDF', icon: 'document-text' as const },
];

export function ShareSheet({ visible, property, onClose }: ShareSheetProps) {
  const { colors, radius, spacing } = useTheme();
  if (!property) return null;

  const link = `https://homeify.ng/property/${property.id}`;

  const handle = async (id: string) => {
    switch (id) {
      case 'copy':
        await Clipboard.setStringAsync(link);
        Alert.alert('Copied', 'Property link copied to clipboard');
        break;
      case 'whatsapp':
        await Share.share({ message: `${property.title}\n${property.priceLabel}\n${link}` });
        break;
      case 'pdf':
        Alert.alert('PDF', 'Property summary saved (mock PDF export ready for backend).');
        break;
      default:
        await Share.share({
          title: property.title,
          message: `${property.title} — ${property.priceLabel}\n${property.location}\n${link}`,
        });
    }
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={[styles.sheet, { backgroundColor: colors.surface, borderTopLeftRadius: radius.xxl, borderTopRightRadius: radius.xxl, padding: spacing.lg }]}>
          <Text style={[styles.title, { color: colors.text }]}>Share Property</Text>
          {OPTIONS.map((o) => (
            <Pressable key={o.id} onPress={() => handle(o.id)} style={[styles.row, { borderBottomColor: colors.border }]}>
              <Ionicons name={o.icon} size={22} color={colors.primary} />
              <Text style={{ color: colors.text, marginLeft: spacing.md, fontFamily: 'Inter_500Medium' }}>{o.label}</Text>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { paddingBottom: 40 },
  title: { fontSize: 18, fontFamily: 'Inter_700Bold', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1 },
});
