import React, { useState, useEffect, useRef } from "react";
import { Text, View, StyleSheet, Animated } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { spacing } from "../utils/sizes";
import { colors } from "../utils/colors";

const minutesToMillis = (min) => min * 1000 * 60;
const formatTime = (time) => (time < 10 ? `0${time}` : time);

const RING_SIZE = 240;
const STROKE_WIDTH = 6;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export const Countdown = ({ minutes = 0.1, isPaused, onProgress, onEnd }) => {
  const interval = useRef(null);
  const [millis, setMillis] = useState(null);

  // Glow pulse animation
  const glowAnim = useRef(new Animated.Value(0.6)).current;
  // Ring progress animation
  const ringAnim = useRef(new Animated.Value(1)).current;

  const reset = () => setMillis(minutesToMillis(minutes));

  const countDown = () => {
    setMillis((time) => {
      if (time === 0) {
        clearInterval(interval.current);
        return time;
      }
      return time - 1000;
    });
  };

  useEffect(() => {
    setMillis(minutesToMillis(minutes));
    ringAnim.setValue(1);
  }, [minutes]);

  useEffect(() => {
    if (millis !== null) {
      const progress = millis / minutesToMillis(minutes);
      onProgress(progress);
      // Ring animation
      Animated.timing(ringAnim, {
        toValue: progress,
        duration: 800,
        useNativeDriver: false,
      }).start();
      if (millis === 0) {
        onEnd(reset);
      }
    }
  }, [millis, minutes]);

  // ✅ CRITICAL: actual timer interval start/stop
  useEffect(() => {
    if (isPaused) {
      if (interval.current) clearInterval(interval.current);
      return;
    }
    interval.current = setInterval(countDown, 1000);
    return () => clearInterval(interval.current);
  }, [isPaused]);

  // Pulse glow animation when running
  useEffect(() => {
    if (!isPaused) {
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.5,
            duration: 1500,
            useNativeDriver: false,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      glowAnim.setValue(0.6);
    }
  }, [isPaused]);

  const minute =
    Math.floor(
      (millis === null ? minutesToMillis(minutes) : millis) / 1000 / 60
    ) % 60;
  const seconds =
    Math.floor((millis === null ? minutesToMillis(minutes) : millis) / 1000) %
    60;

  const strokeDashoffset = ringAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  });

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0.5, 1],
    outputRange: [0.3, 0.9],
  });

  return (
    <View style={styles.wrapper}>
      {/* Outer glow ring (animated) */}
      <Animated.View style={[styles.glowRing, { opacity: glowOpacity }]} />

      {/* SVG Progress Ring */}
      <Svg
        width={RING_SIZE}
        height={RING_SIZE}
        style={styles.svg}
      >
        {/* Background track */}
        <Circle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={STROKE_WIDTH}
          fill="transparent"
        />
        {/* Progress arc */}
        <AnimatedCircle
          cx={RING_SIZE / 2}
          cy={RING_SIZE / 2}
          r={RADIUS}
          stroke={colors.primary}
          strokeWidth={STROKE_WIDTH}
          fill="transparent"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
        />
      </Svg>

      {/* Inner card with time */}
      <View style={styles.container}>
        <Text style={styles.text}>
          {formatTime(minute)}:{formatTime(seconds)}
        </Text>
        {!isPaused && (
          <View style={styles.runningDot}>
            <Animated.View
              style={[styles.dot, { opacity: glowAnim }]}
            />
            <Text style={styles.runningLabel}>RUNNING</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  glowRing: {
    position: "absolute",
    width: RING_SIZE + 20,
    height: RING_SIZE + 20,
    borderRadius: (RING_SIZE + 20) / 2,
    backgroundColor: "transparent",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 0,
  },
  svg: {
    position: "absolute",
  },
  container: {
    width: RING_SIZE - STROKE_WIDTH * 2 - 20,
    height: RING_SIZE - STROKE_WIDTH * 2 - 20,
    borderRadius: (RING_SIZE - STROKE_WIDTH * 2 - 20) / 2,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  text: {
    fontSize: 56,
    fontWeight: "200",
    color: colors.white,
    letterSpacing: 2,
    textAlign: "center",
  },
  runningDot: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  runningLabel: {
    color: colors.success,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
});
