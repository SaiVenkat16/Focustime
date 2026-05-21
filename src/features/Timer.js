import React, { useState, useEffect } from "react";
import { View, StyleSheet, Text, Vibration, BackHandler } from "react-native";
import { useKeepAwake } from "expo-keep-awake";
import { Countdown } from "../components/Countdown";
import { RoundedButton } from "../components/RoundedButton";
import { spacing } from "../utils/sizes";
import { colors } from "../utils/colors";
import { Timing } from "./Timing";
import { MaterialIcons } from "@expo/vector-icons";

const ONE_SECOND_IN_MS = 1000;

const PATTERN = [
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
  1 * ONE_SECOND_IN_MS,
];

export const Timer = ({ focusSubject, clearSubject, onTimerEnd }) => {
  useKeepAwake();
  const [isStarted, setIsStarted] = useState(false);
  const [minutes, setMinutes] = useState(10);

  const onEnd = (reset) => {
    Vibration.vibrate(PATTERN);
    setIsStarted(false);
    reset();
    onTimerEnd(focusSubject, minutes);
  };

  const handleChangeTime = (newMinutes) => {
    if (!isStarted) {
      setMinutes(newMinutes);
    }
  };

  // Android hardware back button → home screen ki vellu
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        clearSubject();
        return true; // prevent default (app close)
      }
    );
    return () => backHandler.remove();
  }, [clearSubject]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerLabel}>FOCUSING ON</Text>
          <Text style={styles.headerTask} numberOfLines={1}>{focusSubject}</Text>
        </View>
        <RoundedButton
          size={42}
          icon={<MaterialIcons name="close" size={20} color={colors.white} />}
          onPress={clearSubject}
          style={styles.closeButton}
        />
      </View>

      {/* Countdown */}
      <View style={styles.countdown}>
        <Countdown
          minutes={minutes}
          isPaused={!isStarted}
          onProgress={() => {}}
          onEnd={onEnd}
        />
      </View>

      {/* Timing buttons */}
      <View style={styles.timingWrapper}>
        <Timing onChangeTime={handleChangeTime} isStarted={isStarted} />
      </View>

      {/* Start / Pause button */}
      <View style={styles.buttonWrapper}>
        {!isStarted ? (
          <RoundedButton
            variant="filled"
            title="START"
            size={100}
            pulse={true}
            onPress={() => setIsStarted(true)}
          />
        ) : (
          <RoundedButton
            title="PAUSE"
            size={100}
            onPress={() => setIsStarted(false)}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerLeft: {
    flex: 1,
    marginRight: spacing.md,
  },
  headerLabel: {
    color: colors.secondary,
    fontWeight: "600",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  headerTask: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "700",
  },
  closeButton: {
    borderWidth: 0,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  countdown: {
    flex: 0.5,
    alignItems: "center",
    justifyContent: "center",
  },
  timingWrapper: {
    flex: 0.2,
    flexDirection: "row",
    paddingTop: spacing.xl,
  },
  buttonWrapper: {
    flex: 0.3,
    flexDirection: "row",
    padding: spacing.md,
    justifyContent: "center",
    alignItems: "center",
  },
});
