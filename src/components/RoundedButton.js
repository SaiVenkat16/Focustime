import React, { useEffect, useRef } from "react";
import { TouchableOpacity, Text, StyleSheet, View, Animated } from "react-native";
import { colors } from "../utils/colors";

export const RoundedButton = ({
  style = {},
  textStyle = {},
  size = 125,
  icon = null,
  title,
  variant = "outlined",
  pulse = false,
  ...props
}) => {
  const isFilled = variant === "filled";
  const isDanger = variant === "danger";

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const pulseOpacity = useRef(new Animated.Value(0)).current;

  const bgColor = isFilled
    ? colors.primary
    : isDanger
      ? "rgba(239, 68, 68, 0.15)"
      : "rgba(255, 255, 255, 0.05)";
  const borderColor = isFilled
    ? colors.primary
    : isDanger
      ? "rgba(239, 68, 68, 0.4)"
      : "rgba(255, 255, 255, 0.15)";
  const textColor = isFilled
    ? colors.white
    : isDanger
      ? colors.danger
      : colors.white;

  useEffect(() => {
    if (pulse && isFilled) {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(pulseAnim, {
              toValue: 1.15,
              duration: 900,
              useNativeDriver: true,
            }),
            Animated.timing(pulseOpacity, {
              toValue: 0.4,
              duration: 900,
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(pulseAnim, {
              toValue: 1,
              duration: 900,
              useNativeDriver: true,
            }),
            Animated.timing(pulseOpacity, {
              toValue: 0,
              duration: 900,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
      animation.start();
      return () => animation.stop();
    } else {
      pulseAnim.setValue(1);
      pulseOpacity.setValue(0);
    }
  }, [pulse, isFilled]);

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      {/* Pulse ring behind button */}
      {isFilled && (
        <Animated.View
          style={[
            styles(size).pulseRing,
            {
              transform: [{ scale: pulseAnim }],
              opacity: pulseOpacity,
            },
          ]}
        />
      )}
      <TouchableOpacity
        style={[
          styles(size).radius,
          { backgroundColor: bgColor, borderColor },
          style,
        ]}
        onPress={props.onPress}
        activeOpacity={0.75}
      >
        {icon ? <View style={styles(size).iconContainer}>{icon}</View> : null}
        {title ? (
          <Text style={[styles(size).text, { color: textColor }, textStyle]}>
            {title}
          </Text>
        ) : null}
      </TouchableOpacity>
    </View>
  );
};

const styles = (size) => ({
  radius: {
    borderRadius: size / 2,
    width: size,
    height: size,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  pulseRing: {
    position: "absolute",
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: colors.primary,
  },
  text: { fontSize: size / 4.5, fontWeight: "700", letterSpacing: 1 },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});
