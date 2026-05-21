import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal } from "react-native";
import { colors } from "../utils/colors";
import { spacing } from "../utils/sizes";
import { MaterialIcons } from "@expo/vector-icons";
import { getCategoryById } from "../utils/categories";

const formatDate = (isoString) => {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "Yesterday";
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

const StatsBar = ({ history, streak }) => {
  const totalSessions = history.length;
  const totalMinutes = history.reduce((sum, item) => sum + (item.minutes || 0), 0);
  const totalHours = Math.floor(totalMinutes / 60);
  const remMins = totalMinutes % 60;

  return (
    <View style={styles.statsContainer}>
      <View style={styles.statCard}>
        <MaterialIcons name="check-circle" size={20} color={colors.success} />
        <Text style={styles.statNumber}>{totalSessions}</Text>
        <Text style={styles.statLabel}>Sessions</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statCard}>
        <MaterialIcons name="schedule" size={20} color={colors.primary} />
        <Text style={styles.statNumber}>
          {totalHours > 0 ? `${totalHours}h ${remMins}m` : `${totalMinutes}m`}
        </Text>
        <Text style={styles.statLabel}>Total Focus</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statCard}>
        <MaterialIcons name="local-fire-department" size={20} color="#F59E0B" />
        <Text style={styles.statNumber}>
          {streak?.current || 0}
        </Text>
        <Text style={styles.statLabel}>Day Streak</Text>
      </View>
    </View>
  );
};

export const FocusHistory = ({ history, streak, onClear }) => {
  const [showClearModal, setShowClearModal] = useState(false);

  const renderItem = ({ item }) => {
    const cat = item.category ? getCategoryById(item.category.id || item.category) : null;
    return (
      <View style={styles.itemContainer}>
        <View style={styles.itemLeft}>
          {cat ? (
            <View style={[styles.catDot, { backgroundColor: cat.color }]} />
          ) : (
            <MaterialIcons
              name="check-circle"
              size={22}
              color={colors.success}
              style={styles.checkIcon}
            />
          )}
          <View style={styles.itemTextGroup}>
            <Text style={styles.itemSubject} numberOfLines={1}>
              {typeof item === "string" ? item : item.subject}
            </Text>
            <View style={styles.itemMetaRow}>
              {cat && (
                <Text style={[styles.catLabel, { color: cat.color }]}>
                  {cat.label}  ·{"  "}
                </Text>
              )}
              <Text style={styles.itemMeta}>
                {item.minutes ? `${item.minutes} min` : ""}
                {item.completedAt ? `  ·  ${formatDate(item.completedAt)}` : ""}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.itemBadge}>
          <MaterialIcons name="check" size={14} color={colors.success} />
        </View>
      </View>
    );
  };

  if (!history || !history.length) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialIcons name="hourglass-empty" size={48} color={colors.secondary} style={{ marginBottom: spacing.md }} />
        <Text style={styles.emptyTitle}>No sessions yet!</Text>
        <Text style={styles.emptySubtitle}>Complete a focus session{"\n"}to see it here.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatsBar history={history} streak={streak} />

      <View style={styles.historyHeader}>
        <Text style={styles.title}>RECENT SESSIONS</Text>
        <TouchableOpacity onPress={() => setShowClearModal(true)} style={styles.clearButton}>
          <MaterialIcons name="delete-outline" size={18} color={colors.danger} />
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) =>
          typeof item === "string" ? item + Math.random() : item.id
        }
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Custom Clear Confirmation Modal */}
      <Modal
        visible={showClearModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowClearModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconWrap}>
              <MaterialIcons name="delete-outline" size={32} color={colors.danger} />
            </View>
            <Text style={styles.modalTitle}>Clear History</Text>
            <Text style={styles.modalMessage}>
              All focus sessions will be permanently deleted. This cannot be undone.
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setShowClearModal(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalDeleteBtn}
                onPress={() => {
                  setShowClearModal(false);
                  onClear();
                }}
                activeOpacity={0.7}
              >
                <Text style={styles.modalDeleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    flex: 1,
    marginTop: spacing.lg,
  },
  emptyContainer: {
    padding: spacing.md,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginTop: spacing.xl,
  },
  emptyTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    color: colors.secondary,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },

  // Stats
  statsContainer: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginVertical: 4,
  },
  statNumber: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.5,
  },

  // History header
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "rgba(239,68,68,0.08)",
  },
  clearText: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: "600",
  },

  // List items
  listContainer: {
    paddingBottom: spacing.xl,
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkIcon: {
    marginRight: spacing.md,
  },
  catDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.md,
    marginTop: 2,
  },
  itemMetaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  catLabel: {
    fontSize: 11,
    fontWeight: "700",
  },
  itemTextGroup: {
    flex: 1,
  },
  itemSubject: {
    fontSize: 15,
    color: colors.white,
    fontWeight: "600",
    marginBottom: 3,
  },
  itemMeta: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: "400",
  },
  itemBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(16,185,129,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.sm,
  },

  // Custom Modal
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
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(239,68,68,0.1)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.md,
  },
  modalTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: spacing.sm,
    textAlign: "center",
  },
  modalMessage: {
    color: colors.secondary,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  modalActions: {
    flexDirection: "row",
    gap: spacing.md,
    width: "100%",
  },
  modalCancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
  },
  modalCancelText: {
    color: colors.secondary,
    fontSize: 15,
    fontWeight: "600",
  },
  modalDeleteBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.danger,
    alignItems: "center",
  },
  modalDeleteText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "700",
  },
});
