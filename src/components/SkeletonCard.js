import React, { useContext, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';
import { ThemeContext } from '../context/ThemeContext';

export default function SkeletonCard() {
  const { theme } = useContext(ThemeContext);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 800 }),
        withTiming(0.4, { duration: 800 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.card, { backgroundColor: theme.colors.surface }, animatedStyle]}>
      <View style={[styles.avatar, { backgroundColor: theme.colors.border }]} />
      <View style={styles.info}>
        <View style={[styles.titleLine, { backgroundColor: theme.colors.border }]} />
        <View style={[styles.subLine, { backgroundColor: theme.colors.border }]} />
        <View style={[styles.subLineShort, { backgroundColor: theme.colors.border }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  titleLine: {
    height: 16,
    borderRadius: 8,
    width: '80%',
    marginBottom: 8,
  },
  subLine: {
    height: 12,
    borderRadius: 6,
    width: '60%',
    marginBottom: 8,
  },
  subLineShort: {
    height: 12,
    borderRadius: 6,
    width: '40%',
  },
});
