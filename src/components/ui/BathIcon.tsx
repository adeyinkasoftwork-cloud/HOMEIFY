import { MaterialCommunityIcons } from '@expo/vector-icons';

export function BathIcon({ size = 16, color }: { size?: number; color: string }) {
  return <MaterialCommunityIcons name="shower" size={size} color={color} />;
}
