export default function Loading() {
  return (
    <div className="flex items-center justify-center px-5 mt-10">
      <div className="w-full max-w-lg space-y-6 rounded-xl border bg-card p-6">
        <div className="space-y-2">
          <div className="h-8 w-60 rounded-md bg-muted animate-pulse" />
          <div className="h-4 w-80 rounded-md bg-muted/60 animate-pulse" />
        </div>
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-12 rounded-md bg-muted/60 animate-pulse"
            />
          ))}
        </div>
        <div className="h-10 w-full rounded-md bg-muted animate-pulse" />
      </div>
    </div>
  );
}
