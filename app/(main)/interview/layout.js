import { Suspense } from "react";

export default function Layout({ children }) {
  return (
    <div className="px-5">
      <Suspense
        fallback={
          <div className="space-y-6 mt-4">
            <div className="h-10 w-64 rounded-md bg-muted animate-pulse" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-32 rounded-xl bg-muted/60 animate-pulse"
                />
              ))}
            </div>
            <div className="h-72 rounded-xl bg-muted/60 animate-pulse" />
          </div>
        }
      >
        {children}
      </Suspense>
    </div>
  );
}
