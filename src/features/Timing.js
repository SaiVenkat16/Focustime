import React, { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity, TextInput } from "react-native";
import { RoundedButton } from "../components/RoundedButton";
import { colors } from "../utils/colors";
import { spacing } from "../utils/sizes";
import { MaterialIcons } from "@expo/vector-icons";

const PRESETS = [
  { label: "5m", value: 5 },
  { label: "10m", value: 10 },
  { label: "15m", value: 15 },
  { label: "25m", value: 25 },
  { label: "50m", value: 50 },
];

export const Timing = ({ onChangeTime, isStarted }) => {
  const [isCustom, setIsCustom] = useState(false);
  const [customTime, setCustomTime] = useState("");
  const [selected, setSelected] = useState(10);

  const handleSelect = (value) => {
    if (isStarted) return; // Timer running unte change cheyyadam ledu
    setSelected(value);
    onChangeTime(value);
    setIsCustom(false);
  };

  const handleCustomTimeSubmit = () => {
    const time = parseInt(customTime);
    if (!isNaN(time) && time > 0 && time <= 180) {
      setSelected(null);
      onChangeTime(time);
      setIsCustom(false);
      setCustomTime("");
    }
  };

  if (isCustom) {
    return (
      <View style={styles.customContainer}>
        <TextInput
          style={styles.customInput}
          keyboardType="numeric"
          placeholder="min"
          placeholderTextColor="rgba(255,255,255,0.3)"
          value={customTime}
          onChangeText={setCustomTime}
          onSubmitEditing={handleCustomTimeSubmit}
          returnKeyType="done"
          autoFocus
          maxLength={3}
          selectionColor={colors.primary}
        />
        <TouchableOpacity style={styles.actionBtn} onPress={handleCustomTimeSubmit}>
          <MaterialIcons name="check" size={16} color={colors.white} />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, { marginLeft: 4 }]} onPress={() => { setIsCustom(false); setCustomTime(""); }}>
          <MaterialIcons name="close" size={16} color={colors.secondary} />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {PRESETS.map((preset) => (
        <TouchableOpacity
          key={preset.value}
          style={[
            styles.presetButton,
            selected === preset.value && styles.presetButtonActive,
            isStarted && styles.presetButtonDisabled,
          ]}
          onPress={() => handleSelect(preset.value)}
          activeOpacity={isStarted ? 1 : 0.7}
        >
          <Text
            style={[
              styles.presetText,
              selected === preset.value && styles.presetTextActive,
              isStarted && styles.presetTextDisabled,
            ]}
          >
            {preset.label}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={[styles.presetButton, isStarted && styles.presetButtonDisabled]}
        onPress={() => !isStarted && setIsCustom(true)}
        activeOpacity={isStarted ? 1 : 0.7}
      >
        <MaterialIcons
          name="edit"
          size={16}
          color={isStarted ? "rgba(255,255,255,0.2)" : colors.secondary}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    paddingHorizontal: spacing.md,
  },
  presetButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.04)",
    minWidth: 48,
  },
  presetButtonActive: {
    borderColor: colors.primary,
    backgroundColor: "rgba(99,102,241,0.2)",
  },
  presetButtonDisabled: {
    opacity: 0.35,
  },

  presetText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "600",
  },
  presetTextActive: {
    color: colors.primary,
  },
  presetTextDisabled: {
    color: "rgba(255,255,255,0.2)",
  },
  customContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    gap: 6,
  },
  customInput: {
    width: 70,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: "rgba(99,102,241,0.1)",
    color: colors.white,
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    paddingHorizontal: 8,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
});
