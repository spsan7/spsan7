// Central place for all tier metadata used by the UI.
// Keeping this in one file makes it easier for beginners to tweak labels/colors.
export const TIER_ORDER = ["SSS", "SS", "S", "A", "B", "C", "D", "F"];

// Tailwind gradient classes chosen to match the gaming-tier aesthetic requested.
export const TIER_STYLES = {
  SSS: "from-fuchsia-500 via-pink-500 to-violet-500",
  SS: "from-pink-500 via-rose-500 to-pink-600",
  S: "from-violet-500 via-indigo-500 to-blue-500",
  A: "from-cyan-400 via-sky-400 to-cyan-500",
  B: "from-sky-300 via-blue-300 to-sky-400",
  C: "from-emerald-400 via-green-400 to-emerald-500",
  D: "from-amber-400 via-orange-400 to-amber-500",
  F: "from-red-500 via-rose-500 to-red-600",
};

// Mock placeholders so the tier board looks complete in Step 1.
// In later steps, these avatars will be replaced by ranked engagers.
export const MOCK_TIERS = {
  SSS: [
    { id: "u1", username: "whalealpha", score: 392, avatarUrl: "https://i.pravatar.cc/80?img=12" },
    { id: "u2", username: "degenkai", score: 377, avatarUrl: "https://i.pravatar.cc/80?img=32" },
  ],
  SS: [
    { id: "u3", username: "nftvibes", score: 298, avatarUrl: "https://i.pravatar.cc/80?img=44" },
    { id: "u4", username: "ethluna", score: 281, avatarUrl: "https://i.pravatar.cc/80?img=21" },
    { id: "u5", username: "soloracle", score: 274, avatarUrl: "https://i.pravatar.cc/80?img=55" },
  ],
  S: [
    { id: "u6", username: "memeengine", score: 249, avatarUrl: "https://i.pravatar.cc/80?img=8" },
    { id: "u7", username: "chainsniper", score: 234, avatarUrl: "https://i.pravatar.cc/80?img=19" },
  ],
  A: [
    { id: "u8", username: "airdrophunt", score: 201, avatarUrl: "https://i.pravatar.cc/80?img=10" },
    { id: "u9", username: "liquiditymax", score: 194, avatarUrl: "https://i.pravatar.cc/80?img=5" },
  ],
  B: [
    { id: "u10", username: "moonthreads", score: 168, avatarUrl: "https://i.pravatar.cc/80?img=36" },
    { id: "u11", username: "altseasoner", score: 162, avatarUrl: "https://i.pravatar.cc/80?img=28" },
  ],
  C: [{ id: "u12", username: "gweiwizard", score: 139, avatarUrl: "https://i.pravatar.cc/80?img=16" }],
  D: [{ id: "u13", username: "pumpwatch", score: 120, avatarUrl: "https://i.pravatar.cc/80?img=24" }],
  F: [{ id: "u14", username: "lurkermode", score: 72, avatarUrl: "https://i.pravatar.cc/80?img=48" }],
};
