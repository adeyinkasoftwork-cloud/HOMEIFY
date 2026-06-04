import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

import { useTheme } from '@/core/theme/ThemeContext';
import type { Agent } from '@/core/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface AgentCardProps {
  agent: Agent;
  propertyId?: string;
}

export function AgentCard({ agent, propertyId }: AgentCardProps) {
  const { colors, radius, shadows, spacing } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderRadius: radius.lg, ...shadows.sm, padding: spacing.lg }]}>
      <Image source={{ uri: agent.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>{agent.name}</Text>
        <Text style={[styles.title, { color: colors.textSecondary }]}>{agent.title}</Text>
        {agent.verified && <Badge label="Verified Agent" variant="verified" />}
        <View style={styles.stats}>
          <Text style={{ color: colors.textMuted, fontSize: 12 }}>★ {agent.rating.toFixed(1)} ({agent.reviewCount})</Text>
        </View>
      </View>
      <Button
        title="Chat"
        size="sm"
        onPress={() => router.push(`/chat/${agent.id}`)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  title: { fontSize: 13, fontFamily: 'Inter_400Regular', marginTop: 2 },
  stats: { marginTop: 4 },
});
