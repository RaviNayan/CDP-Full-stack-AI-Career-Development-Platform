export default function Loading() {
  return (
    <div className="px-5">
      <div className="flex items-center justify-between mb-5">
      </div>
      <div className="space-y-6 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-xl bg-muted/60 animate-pulse"
            />
          ))}
        </div>
        <div className="h-80 rounded-xl bg-muted/60 animate-pulse" />
      </div>
    </div>
  );
}
