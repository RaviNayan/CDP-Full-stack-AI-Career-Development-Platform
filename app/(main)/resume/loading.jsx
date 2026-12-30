export default function Loading() {
  return (
    <div className="container mx-auto px-5 space-y-6 mt-4">
      <div className="flex items-center justify-between">
        <div className="h-12 w-72 rounded-md bg-muted animate-pulse" />
        <div className="h-10 w-32 rounded-md bg-muted animate-pulse" />
      </div>
      <div className="h-[600px] rounded-xl bg-muted/60 animate-pulse" />
    </div>
  );
}
