import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewToken,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/auth-store';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    image: 'https://picsum.photos/seed/onboard1/800/1200',
    title: 'Find Your Dream Home',
    subtitle: 'Discover premium properties across Nigeria — buy, rent, lease, or shortlet.',
  },
  {
    id: '2',
    image: 'https://picsum.photos/seed/onboard2/800/1200',
    title: 'Connect with Verified Agents',
    subtitle: 'Chat directly with trusted agents and schedule inspections with ease.',
  },
  {
    id: '3',
    image: 'https://picsum.photos/seed/onboard3/800/1200',
    title: 'Your Property Journey Starts Here',
    subtitle: 'Save favorites, compare listings, and explore properties on the map.',
  },
];

export default function OnboardingScreen() {
  const { colors, spacing } = useTheme();
  const insets = useSafeAreaInsets();
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems[0]?.index != null) setIndex(viewableItems[0].index);
  }).current;

  const finish = () => {
    completeOnboarding();
    router.replace('/(auth)/welcome');
  };

  const next = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1 });
    } else {
      finish();
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ImageBackground source={{ uri: item.image }} style={{ width, flex: 1 }}>
            <View style={[styles.overlay, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 120 }]}>
              <Pressable onPress={finish} style={styles.skip}>
                <Text style={styles.skipText}>Skip</Text>
              </Pressable>
              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
            </View>
          </ImageBackground>
        )}
      />
      <View style={[styles.footer, { paddingBottom: insets.bottom + 24, backgroundColor: colors.surface }]}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === index ? colors.primary : colors.border, width: i === index ? 24 : 8 },
              ]}
            />
          ))}
        </View>
        <Button title={index === SLIDES.length - 1 ? 'Get Started' : 'Next'} onPress={next} fullWidth />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'space-between', paddingHorizontal: 24 },
  skip: { alignSelf: 'flex-end' },
  skipText: { color: '#fff', fontSize: 16, fontFamily: 'Inter_500Medium' },
  content: { flex: 1, justifyContent: 'flex-end' },
  title: { color: '#fff', fontSize: 28, fontFamily: 'Inter_700Bold', marginBottom: 12 },
  subtitle: { color: 'rgba(255,255,255,0.9)', fontSize: 16, lineHeight: 24, fontFamily: 'Inter_400Regular' },
  footer: { paddingHorizontal: 24, paddingTop: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginBottom: 20 },
  dot: { height: 8, borderRadius: 4 },
});
