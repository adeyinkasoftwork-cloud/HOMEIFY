import { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useAuthStore } from '@/stores/auth-store';

export default function SplashScreen() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasOnboarded = useAuthStore((s) => s.hasOnboarded);
  const accountType = useAuthStore((s) => s.accountType);

  const logoScale = useSharedValue(0.3);
  const logoRotate = useSharedValue(-12);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const bar1 = useSharedValue(0);
  const bar2 = useSharedValue(0);
  const bar3 = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 400 });
    logoScale.value = withSequence(
      withTiming(1.15, { duration: 700, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 300 }),
    );
    logoRotate.value = withTiming(0, { duration: 900, easing: Easing.out(Easing.back(1.2)) });
    bar1.value = withDelay(200, withTiming(1, { duration: 500 }));
    bar2.value = withDelay(350, withTiming(1, { duration: 500 }));
    bar3.value = withDelay(500, withTiming(1, { duration: 500 }));
    textOpacity.value = withDelay(700, withTiming(1, { duration: 500 }));

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        if (accountType === 'agent' || accountType === 'owner') {
          router.replace('/(agent)/dashboard');
        } else {
          router.replace('/(main)/(tabs)/home');
        }
      } else if (hasOnboarded) {
        router.replace('/(auth)/welcome');
      } else {
        router.replace('/(auth)/onboarding');
      }
    }, 2800);
    return () => clearTimeout(timer);
  }, [isAuthenticated, hasOnboarded, accountType]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }, { rotate: `${logoRotate.value}deg` }],
  }));

  const textStyle = useAnimatedStyle(() => ({ opacity: textOpacity.value }));

  const b1 = useAnimatedStyle(() => ({ transform: [{ scaleY: bar1.value }], opacity: bar1.value }));
  const b2 = useAnimatedStyle(() => ({ transform: [{ scaleY: bar2.value }], opacity: bar2.value }));
  const b3 = useAnimatedStyle(() => ({ transform: [{ scaleY: bar3.value }], opacity: bar3.value }));

  return (
    <View style={styles.container}>
      <View style={styles.bars}>
        <Animated.View style={[styles.bar, styles.bar1, b1]} />
        <Animated.View style={[styles.bar, styles.bar2, b2]} />
        <Animated.View style={[styles.bar, styles.bar3, b3]} />
      </View>
      <Animated.View style={[styles.logoWrap, logoStyle]}>
        <Image source={require('@/assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
      </Animated.View>
      <Animated.View style={textStyle}>
        <Text style={styles.brand}>Homeify</Text>
        <Text style={styles.tagline}>Premium Nigerian Real Estate</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bars: {
    position: 'absolute',
    flexDirection: 'row',
    gap: 8,
    bottom: '42%',
    opacity: 0.15,
  },
  bar: { width: 6, height: 80, borderRadius: 3, backgroundColor: '#4A9EFF' },
  bar1: { transform: [{ skewX: '-12deg' }] },
  bar2: { height: 100, backgroundColor: '#2B7FD4' },
  bar3: { transform: [{ skewX: '12deg' }] },
  logoWrap: { alignItems: 'center', marginBottom: 24 },
  logo: { width: 220, height: 80 },
  brand: {
    color: '#4A9EFF',
    fontSize: 32,
    fontFamily: 'Inter_700Bold',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  tagline: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    marginTop: 8,
  },
});
