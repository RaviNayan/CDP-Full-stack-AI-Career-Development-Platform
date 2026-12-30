export default function Loading() {
  return (
    <div className="container mx-auto px-5 space-y-6 mt-4">
      <div className="flex items-center justify-between">
        <div className="h-12 w-80 rounded-md bg-muted animate-pulse" />
        <div className="h-10 w-36 rounded-md bg-muted animate-pulse" />
      </div>
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-28 rounded-xl bg-muted/60 animate-pulse" />
        ))}
      </div>
    </div>
  );
}
