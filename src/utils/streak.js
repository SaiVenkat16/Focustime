import AsyncStorage from "@react-native-async-storage/async-storage";

const STREAK_KEY = "@focustime_streak";

const getTodayString = () => new Date().toDateString();
const getYesterdayString = () => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toDateString();
};

export const loadStreak = async () => {
  try {
    const raw = await AsyncStorage.getItem(STREAK_KEY);
    if (!raw) return { current: 0, longest: 0, lastFocusDate: null };
    return JSON.parse(raw);
  } catch {
    return { current: 0, longest: 0, lastFocusDate: null };
  }
};

export const updateStreak = async (currentStreak) => {
  const today = getTodayString();
  const yesterday = getYesterdayString();

  let newStreak = { ...currentStreak };

  if (newStreak.lastFocusDate === today) {
    // Already focused today — no change
    return newStreak;
  }

  if (newStreak.lastFocusDate === yesterday) {
    // Focused yesterday — streak continues
    newStreak.current = newStreak.current + 1;
  } else {
    // Missed a day or first time — reset
    newStreak.current = 1;
  }

  newStreak.lastFocusDate = today;
  newStreak.longest = Math.max(newStreak.current, newStreak.longest || 0);

  try {
    await AsyncStorage.setItem(STREAK_KEY, JSON.stringify(newStreak));
  } catch (e) {
    console.error("Streak save error:", e);
  }

  return newStreak;
};
