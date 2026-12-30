export default function Loading() {
  return (
    <div className="container mx-auto px-5 pt-24 space-y-6">
      <div className="h-10 w-64 rounded-md bg-muted animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 rounded-xl bg-muted/60 animate-pulse" />
        ))}
      </div>
      <div className="h-80 rounded-xl bg-muted/60 animate-pulse" />
    </div>
  );
}
