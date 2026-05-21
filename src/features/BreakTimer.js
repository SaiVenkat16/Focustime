import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Animated,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { spacing } from "../utils/sizes";

const getBreakMinutes = (focusMinutes) => {
  if (focusMinutes < 15) return 2;
  if (focusMinutes <= 30) return 5;
  if (focusMinutes <= 60) return 10;
  return 15;
};

const formatTime = (t) => (t < 10 ? `0${t}` : `${t}`);

export const BreakTimer = ({ visible, focusMinutes, onDone, onSkip }) => {
  const breakMins = getBreakMinutes(focusMinutes);
  const [secondsLeft, setSecondsLeft] = useState(breakMins * 60);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    if (visible) {
      setSecondsLeft(breakMins * 60);
      setIsRunning(false);
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 60,
        friction: 8,
      }).start();
    }
  }, [visible, breakMins]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            onDone();
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onSkip}
    >
      <View style={styles.overlay}>
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
          {/* Header */}
          <View style={styles.iconWrap}>
            <MaterialIcons name="self-improvement" size={36} color={colors.success} />
          </View>
          <Text style={styles.title}>Time for a Break!</Text>
          <Text style={styles.subtitle}>
            You focused for {focusMinutes} min.{"\n"}Take a {breakMins} min break.
          </Text>

          {/* Countdown display */}
          <View style={styles.timerBox}>
            <Text style={styles.timerText}>
              {formatTime(mins)}:{formatTime(secs)}
            </Text>
            {isRunning && (
              <View style={styles.runningRow}>
                <View style={styles.dot} />
                <Text style={styles.runningLabel}>Break in progress</Text>
              </View>
            )}
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            {!isRunning ? (
              <TouchableOpacity
                style={styles.startBtn}
                onPress={() => setIsRunning(true)}
                activeOpacity={0.8}
              >
                <MaterialIcons name="play-arrow" size={20} color={colors.white} />
                <Text style={styles.startBtnText}>Start Break</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.pauseBtn}
                onPress={() => setIsRunning(false)}
                activeOpacity={0.8}
              >
                <MaterialIcons name="pause" size={20} color={colors.white} />
                <Text style={styles.startBtnText}>Pause</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity style={styles.skipBtn} onPress={onSkip} activeOpacity={0.7}>
              <Text style={styles.skipText}>Skip Break</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: spacing.xl,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "rgba(16,185,129,0.12)",
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.25)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  title: {
    color: colors.white,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    color: colors.secondary,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  timerBox: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxl,
    alignItems: "center",
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    width: "100%",
  },
  timerText: {
    color: colors.white,
    fontSize: 48,
    fontWeight: "200",
    letterSpacing: 2,
  },
  runningRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
  },
  runningLabel: {
    color: colors.success,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  actions: {
    width: "100%",
    gap: spacing.sm,
  },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.success,
    paddingVertical: 14,
    borderRadius: 14,
  },
  pauseBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 14,
  },
  startBtnText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  skipBtn: {
    paddingVertical: 12,
    alignItems: "center",
  },
  skipText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: "600",
  },
});
