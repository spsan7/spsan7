import TierBoard from "./components/TierBoard";

/**
 * Page shell for Step 1.
 * Includes a simple header and the tier board component.
 */
export default function App() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">X Engager Analyzer</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-white">Crypto Tier Board UI</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Clean dark board with colorful tiers and overlapping avatars.
          </p>
        </header>

        <TierBoard />
      </div>
    </main>
  );
}
