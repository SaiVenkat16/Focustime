import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "./src/utils/colors";
import { Focus } from "./src/features/Focus";
import { Timer } from "./src/features/Timer";
import { FocusHistory } from "./src/features/FocusHistory";
import { DailyGoal } from "./src/features/DailyGoal";
import { BreakTimer } from "./src/features/BreakTimer";
import { loadStreak, updateStreak } from "./src/utils/streak";
import { BannerAdView, initInterstitial } from "./src/components/BannerAd";

const HISTORY_KEY = "@focustime_history";
const GOAL_KEY = "@focustime_daily_goal";
const TODAY_KEY = "@focustime_today";

const getTodayString = () => new Date().toDateString();

export default function App() {
  const [currentSubject, setCurrentSubject] = useState(null);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState({ current: 0, longest: 0, lastFocusDate: null });
  const [dailyGoal, setDailyGoal] = useState(3);
  const [todayCount, setTodayCount] = useState(0);
  const [showBreak, setShowBreak] = useState(false);
  const [lastSessionMinutes, setLastSessionMinutes] = useState(10);
  const sessionsSinceAdRef = React.useRef(0);

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      const [storedHistory, storedGoal, storedToday, streakData] = await Promise.all([
        AsyncStorage.getItem(HISTORY_KEY),
        AsyncStorage.getItem(GOAL_KEY),
        AsyncStorage.getItem(TODAY_KEY),
        loadStreak(),
      ]);

      if (storedHistory) setHistory(JSON.parse(storedHistory));
      if (storedGoal) setDailyGoal(JSON.parse(storedGoal));
      if (streakData) setStreak(streakData);

      // Today count — reset if new day
      if (storedToday) {
        const { date, count } = JSON.parse(storedToday);
        if (date === getTodayString()) {
          setTodayCount(count);
        } else {
          // New day — reset
          await AsyncStorage.setItem(TODAY_KEY, JSON.stringify({ date: getTodayString(), count: 0 }));
          setTodayCount(0);
        }
      }
    } catch (e) {
      console.error("Load error:", e);
    }
  };

  const saveHistory = async (newHistory) => {
    try {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    } catch (e) {
      console.error("History save error:", e);
    }
  };

  const addToHistory = async (subject, minutes, category) => {
    const newEntry = {
      id: Date.now().toString(),
      subject,
      minutes,
      category: category || null,
      completedAt: new Date().toISOString(),
    };
    const newHistory = [newEntry, ...history];
    setHistory(newHistory);
    saveHistory(newHistory);

    // Update streak
    const newStreak = await updateStreak(streak);
    setStreak(newStreak);

    // Update today count
    const newCount = todayCount + 1;
    setTodayCount(newCount);
    await AsyncStorage.setItem(TODAY_KEY, JSON.stringify({ date: getTodayString(), count: newCount }));

    // Interstitial every 3rd session
    sessionsSinceAdRef.current += 1;
    if (sessionsSinceAdRef.current >= 3) {
      sessionsSinceAdRef.current = 0;
      initInterstitial(); // Non-blocking — show ad
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (e) {
      console.error("Clear error:", e);
    }
  };

  const handleGoalChange = async (newGoal) => {
    setDailyGoal(newGoal);
    try {
      await AsyncStorage.setItem(GOAL_KEY, JSON.stringify(newGoal));
    } catch (e) {}
  };

  const handleTimerEnd = (subject, minutes, category) => {
    addToHistory(subject, minutes, category);
    setLastSessionMinutes(minutes);
    setShowBreak(true); // Show break timer
  };

  const handleBreakDone = () => {
    setShowBreak(false);
    setCurrentSubject(null);
    setCurrentCategory(null);
  };

  const handleBreakSkip = () => {
    setShowBreak(false);
    setCurrentSubject(null);
    setCurrentCategory(null);
  };

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="light" backgroundColor={colors.darkBlue} />
          <SafeAreaView style={styles.safeArea}>
            {!currentSubject ? (
              <>
                <Focus
                  addSubject={(subject, category) => {
                    setCurrentSubject(subject);
                    setCurrentCategory(category);
                  }}
                />
                <DailyGoal
                  todayCount={todayCount}
                  goal={dailyGoal}
                  onChangeGoal={handleGoalChange}
                />
                <FocusHistory
                  history={history}
                  streak={streak}
                  onClear={clearHistory}
                />
                <BannerAdView />
              </>
            ) : (
              <Timer
                focusSubject={currentSubject}
                focusCategory={currentCategory}
                onTimerEnd={(subject, minutes) => {
                  handleTimerEnd(subject, minutes, currentCategory);
                }}
                clearSubject={() => {
                  setCurrentSubject(null);
                  setCurrentCategory(null);
                }}
              />
            )}
          </SafeAreaView>

          {/* Smart Break Timer Modal */}
          <BreakTimer
            visible={showBreak}
            focusMinutes={lastSessionMinutes}
            onDone={handleBreakDone}
            onSkip={handleBreakSkip}
          />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.darkBlue,
  },
  safeArea: {
    flex: 1,
  },
});
