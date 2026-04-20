/**
 * One horizontal row in the gaming-style tier board.
 * - Left side: colorful tier label.
 * - Right side: dark track containing overlapping circular avatars.
 */
export default function TierRow({ tier, gradientClass, users = [] }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-3">
      {/* Tier label with bright gradient and bold text */}
      <div
        className={`flex h-[88px] items-center justify-center rounded-xl bg-gradient-to-br ${gradientClass} text-2xl font-black tracking-wide text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)]`}
      >
        {tier}
      </div>

      {/* Long dark lane where avatars live */}
      <div className="relative flex h-[88px] items-center overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-950/90 px-4 py-2">
        <div className="flex min-w-full items-center">
          {users.length === 0 ? (
            <p className="text-sm text-zinc-500">No users in this tier yet</p>
          ) : (
            users.map((user, index) => (
              <button
                key={user.id}
                type="button"
                title={`@${user.username} • score ${user.score}`}
                className="group relative focus:outline-none"
                style={{ marginLeft: index === 0 ? 0 : -10 }}
              >
                {/* Circular avatar with overlapping stack effect */}
                <img
                  src={user.avatarUrl}
                  alt={`@${user.username}`}
                  className="h-14 w-14 rounded-full border-2 border-zinc-900 object-cover shadow-md transition-transform duration-150 group-hover:scale-105"
                />

                {/* Tooltip on hover */}
                <div className="pointer-events-none absolute -top-11 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-zinc-200 shadow-lg group-hover:block">
                  @{user.username} • {user.score}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
