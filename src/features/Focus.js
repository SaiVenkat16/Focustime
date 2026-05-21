import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import { colors } from "../utils/colors";
import { RoundedButton } from "../components/RoundedButton";
import { spacing } from "../utils/sizes";
import { MaterialIcons } from "@expo/vector-icons";
import { CATEGORIES } from "../utils/categories";
import { getDailyQuote } from "../utils/quotes";

const SUGGESTIONS = ["Study", "Work", "Exercise", "Reading", "Meditation"];
const DAILY_QUOTE = getDailyQuote();

export const Focus = ({ addSubject }) => {
  const [subject, setSubject] = useState("");
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleAdd = () => {
    if (!subject.trim()) {
      setError("Please enter a task to focus on!");
      return;
    }
    setError("");
    addSubject(subject.trim(), selectedCategory);
    setSubject("");
    setSelectedCategory(null);
  };

  const handleSuggestion = (text) => {
    setSubject(text);
    setError("");
  };

  return (
    <View style={styles.container}>
      {/* Quote Card */}
      <View style={styles.quoteCard}>
        <MaterialIcons name="format-quote" size={18} color={colors.primary} style={styles.quoteIcon} />
        <Text style={styles.quoteText}>"{DAILY_QUOTE.text}"</Text>
        <Text style={styles.quoteAuthor}>— {DAILY_QUOTE.author}</Text>
      </View>

      {/* Header */}
      <View style={styles.headerContainer}>
        <Text style={styles.appName}>FocusTime</Text>
        <Text style={styles.headerTitle}>What would you like to focus on?</Text>
      </View>

      {/* Input Row */}
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.textInput,
            error ? styles.textInputError : null,
          ]}
          onChangeText={(text) => {
            setSubject(text);
            if (text.trim()) setError("");
          }}
          value={subject}
          placeholder="Enter a task..."
          placeholderTextColor={colors.secondary}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
          selectionColor={colors.primary}
        />
        <View style={styles.button}>
          <RoundedButton
            variant="filled"
            icon={<MaterialIcons name="add" size={28} color={colors.white} />}
            size={56}
            onPress={handleAdd}
          />
        </View>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Quick suggestions */}
      <View style={styles.suggestionsContainer}>
        <Text style={styles.sectionLabel}>Quick Pick</Text>
        <View style={styles.chipRow}>
          {SUGGESTIONS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.chip, subject === s && styles.chipActive]}
              onPress={() => handleSuggestion(s)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, subject === s && styles.chipTextActive]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Category Tags */}
      <View style={styles.categoriesContainer}>
        <Text style={styles.sectionLabel}>Category <Text style={styles.optional}>(optional)</Text></Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory?.id === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.catChip,
                  { borderColor: isSelected ? cat.color : "rgba(255,255,255,0.1)" },
                  isSelected && { backgroundColor: cat.bgColor },
                ]}
                onPress={() =>
                  setSelectedCategory(isSelected ? null : cat)
                }
                activeOpacity={0.7}
              >
                <MaterialIcons
                  name={cat.icon}
                  size={13}
                  color={isSelected ? cat.color : colors.secondary}
                />
                <Text
                  style={[
                    styles.catChipText,
                    isSelected && { color: cat.color, fontWeight: "700" },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  // Quote
  quoteCard: {
    backgroundColor: "rgba(99,102,241,0.07)",
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: "rgba(99,102,241,0.15)",
  },
  quoteIcon: {
    marginBottom: 4,
    opacity: 0.8,
  },
  quoteText: {
    color: colors.white,
    fontSize: 13,
    fontStyle: "italic",
    lineHeight: 20,
    opacity: 0.9,
  },
  quoteAuthor: {
    color: colors.secondary,
    fontSize: 11,
    marginTop: 4,
    fontWeight: "500",
  },
  // Header
  headerContainer: {
    marginBottom: spacing.md,
  },
  appName: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 3,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  headerTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  // Input
  button: {
    justifyContent: "center",
    marginLeft: spacing.md,
  },
  textInput: {
    flex: 1,
    height: 52,
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.15)",
    color: colors.white,
    fontSize: 16,
    paddingHorizontal: spacing.md,
  },
  textInputError: {
    borderColor: colors.danger,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 6,
  },
  // Sections
  sectionLabel: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: spacing.sm,
    textTransform: "uppercase",
  },
  optional: {
    color: "rgba(148,163,184,0.5)",
    fontWeight: "400",
    textTransform: "none",
    letterSpacing: 0,
  },
  // Suggestions
  suggestionsContainer: {
    marginTop: spacing.md,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  chipActive: {
    borderColor: colors.primary,
    backgroundColor: "rgba(99,102,241,0.18)",
  },
  chipText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "500",
  },
  chipTextActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  // Categories
  categoriesContainer: {
    marginTop: spacing.md,
  },
  catChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.03)",
  },
  catChipText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "500",
  },
});
