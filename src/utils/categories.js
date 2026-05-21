export const CATEGORIES = [
  {
    id: "work",
    label: "Work",
    color: "#6366F1",        // indigo
    bgColor: "rgba(99,102,241,0.15)",
    borderColor: "rgba(99,102,241,0.35)",
    icon: "work",
  },
  {
    id: "study",
    label: "Study",
    color: "#8B5CF6",        // purple
    bgColor: "rgba(139,92,246,0.15)",
    borderColor: "rgba(139,92,246,0.35)",
    icon: "menu-book",
  },
  {
    id: "health",
    label: "Health",
    color: "#10B981",        // green
    bgColor: "rgba(16,185,129,0.15)",
    borderColor: "rgba(16,185,129,0.35)",
    icon: "favorite",
  },
  {
    id: "personal",
    label: "Personal",
    color: "#F59E0B",        // amber
    bgColor: "rgba(245,158,11,0.15)",
    borderColor: "rgba(245,158,11,0.35)",
    icon: "person",
  },
  {
    id: "creative",
    label: "Creative",
    color: "#EC4899",        // pink
    bgColor: "rgba(236,72,153,0.15)",
    borderColor: "rgba(236,72,153,0.35)",
    icon: "brush",
  },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || null;

export const DEFAULT_CATEGORY = null; // optional — no selection = no color dot
