import TierRow from "./TierRow";
import { MOCK_TIERS, TIER_ORDER, TIER_STYLES } from "../data/tierConfig";

/**
 * Main board component: maps every tier label to a styled row.
 * Step 1 only handles visual layout; real data wiring comes later.
 */
export default function TierBoard() {
  return (
    <section className="w-full max-w-6xl rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 shadow-2xl backdrop-blur">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Top Engagers Tier Board</h2>
          <p className="text-sm text-zinc-400">Gaming-style ranking board layout (Step 1 UI)</p>
        </div>
      </div>

      <div className="space-y-3">
        {TIER_ORDER.map((tier) => (
          <TierRow
            key={tier}
            tier={tier}
            gradientClass={TIER_STYLES[tier]}
            users={MOCK_TIERS[tier]}
          />
        ))}
      </div>
    </section>
  );
}
