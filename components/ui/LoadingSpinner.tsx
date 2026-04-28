export function LoadingSpinner() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'var(--surface-1)',
            border: '1px solid var(--surface-border)',
          }}
        >
          <div className="p-4">
            <div className="flex justify-between items-center mb-2">
              <div className="h-3 w-10 rounded-full shimmer" style={{ animationDelay: `${i * 0.04}s` }} />
              <div className="h-6 w-6 rounded-full shimmer" style={{ animationDelay: `${i * 0.04 + 0.1}s` }} />
            </div>
            <div className="w-full aspect-square rounded-xl shimmer mb-3" style={{ animationDelay: `${i * 0.04 + 0.05}s` }} />
            <div className="h-4 w-3/4 rounded-full shimmer mb-2" style={{ animationDelay: `${i * 0.04 + 0.08}s` }} />
            <div className="flex gap-1.5">
              <div className="h-5 w-14 rounded-full shimmer" style={{ animationDelay: `${i * 0.04 + 0.12}s` }} />
              <div className="h-5 w-10 rounded-full shimmer opacity-60" style={{ animationDelay: `${i * 0.04 + 0.15}s` }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
