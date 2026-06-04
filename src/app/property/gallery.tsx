import { useRef, useState } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/core/theme/ThemeContext';
import { propertyService } from '@/services/property-service';

const { width, height } = Dimensions.get('window');

export default function GalleryScreen() {
  const { id, index: startIndex } = useLocalSearchParams<{ id: string; index?: string }>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const property = propertyService.getById(id!);
  const [index, setIndex] = useState(Number(startIndex) || 0);
  const mainRef = useRef<FlatList>(null);

  if (!property) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.black }]}>
      <Pressable style={[styles.close, { top: insets.top + 12 }]} onPress={() => router.back()}>
        <Ionicons name="close" size={28} color="#fff" />
      </Pressable>
      <FlatList
        ref={mainRef}
        data={property.images}
        horizontal
        pagingEnabled
        initialScrollIndex={index}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={{ width, height: height * 0.7 }} contentFit="contain" />
        )}
        keyExtractor={(_, i) => String(i)}
      />
      <FlatList
        horizontal
        data={property.images}
        contentContainerStyle={styles.thumbs}
        renderItem={({ item, index: i }) => (
          <Pressable
            onPress={() => {
              setIndex(i);
              mainRef.current?.scrollToIndex({ index: i });
            }}>
            <Image
              source={{ uri: item }}
              style={[styles.thumb, { borderColor: i === index ? colors.primary : 'transparent', opacity: i === index ? 1 : 0.6 }]}
            />
          </Pressable>
        )}
        keyExtractor={(_, i) => `thumb-${i}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  close: { position: 'absolute', right: 20, zIndex: 10 },
  thumbs: { padding: 16, gap: 8 },
  thumb: { width: 64, height: 64, borderRadius: 8, borderWidth: 2, marginRight: 8 },
});
