import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { colors } from "../utils/colors";
import { spacing } from "../utils/sizes";

const GOAL_OPTIONS = [1, 2, 3, 4, 5, 6, 8, 10];

export const DailyGoal = ({ todayCount, goal, onChangeGoal }) => {
  const [showModal, setShowModal] = useState(false);
  const progress = goal > 0 ? Math.min(todayCount / goal, 1) : 0;
  const percent = Math.round(progress * 100);
  const isComplete = todayCount >= goal && goal > 0;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.left}>
          <MaterialIcons
            name={isComplete ? "check-circle" : "flag"}
            size={16}
            color={isComplete ? colors.success : colors.primary}
          />
          <Text style={styles.label}>Daily Goal</Text>
        </View>
        <TouchableOpacity
          style={styles.goalBadge}
          onPress={() => setShowModal(true)}
          activeOpacity={0.7}
        >
          <Text style={styles.goalText}>
            {todayCount}/{goal}
          </Text>
          <MaterialIcons name="edit" size={11} color={colors.secondary} />
        </TouchableOpacity>
      </View>

      {/* Progress track */}
      <View style={styles.trackBg}>
        <View
          style={[
            styles.trackFill,
            {
              width: `${percent}%`,
              backgroundColor: isComplete ? colors.success : colors.primary,
            },
          ]}
        />
      </View>

      {isComplete && (
        <Text style={styles.completeText}>
          Goal achieved! Great work today 🎯
        </Text>
      )}

      {/* Goal picker modal */}
      <Modal
        visible={showModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Set Daily Goal</Text>
            <Text style={styles.modalSubtitle}>
              How many sessions do you want to complete today?
            </Text>
            <View style={styles.optionsGrid}>
              {GOAL_OPTIONS.map((n) => (
                <TouchableOpacity
                  key={n}
                  style={[
                    styles.optionBtn,
                    goal === n && styles.optionBtnActive,
                  ]}
                  onPress={() => {
                    onChangeGoal(n);
                    setShowModal(false);
                  }}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.optionText,
                      goal === n && styles.optionTextActive,
                    ]}
                  >
                    {n}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowModal(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  label: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  goalBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  goalText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700",
  },
  trackBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.07)",
    overflow: "hidden",
  },
  trackFill: {
    height: 6,
    borderRadius: 3,
  },
  completeText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: "600",
    marginTop: 6,
    textAlign: "center",
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.xl,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: spacing.xl,
    width: "100%",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
  },
  modalTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  modalSubtitle: {
    color: colors.secondary,
    fontSize: 13,
    textAlign: "center",
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: spacing.lg,
  },
  optionBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.04)",
    alignItems: "center",
    justifyContent: "center",
  },
  optionBtnActive: {
    borderColor: colors.primary,
    backgroundColor: "rgba(99,102,241,0.2)",
  },
  optionText: {
    color: colors.secondary,
    fontSize: 18,
    fontWeight: "700",
  },
  optionTextActive: {
    color: colors.primary,
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: spacing.xl,
  },
  cancelText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: "600",
  },
});
