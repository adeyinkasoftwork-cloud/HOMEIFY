import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GlassView } from '@/components/ui/GlassView';
import { useTheme } from '@/core/theme/ThemeContext';

export default function TabLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textInverse,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
          height: 72 + insets.bottom,
          paddingBottom: insets.bottom + 8,
          paddingTop: 8,
        },
        tabBarBackground: () => (
          <View style={[styles.tabWrap, { paddingHorizontal: 20, paddingBottom: insets.bottom }]}>
            <GlassView borderRadius={32} style={styles.glassBar}>
              <View style={styles.tabInner} />
            </GlassView>
          </View>
        ),
      }}>
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="home" focused={focused} colors={colors} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="search" focused={focused} colors={colors} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="heart" focused={focused} colors={colors} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="chatbubbles" focused={focused} colors={colors} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon name="person" focused={focused} colors={colors} />
          ),
        }}
      />
    </Tabs>
  );
}

function TabIcon({
  name,
  focused,
  colors,
}: {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  colors: { primary: string; textInverse: string; textMuted: string };
}) {
  if (focused) {
    return (
      <View style={[styles.activeIcon, { backgroundColor: colors.primary }]}>
        <Ionicons name={name} size={22} color={colors.textInverse} />
      </View>
    );
  }
  return <Ionicons name={`${name}-outline` as keyof typeof Ionicons.glyphMap} size={24} color={colors.textMuted} />;
}

const styles = StyleSheet.create({
  tabWrap: { flex: 1, justifyContent: 'flex-end' },
  glassBar: { height: 64, width: '100%' },
  tabInner: { height: 64 },
  activeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
