export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded-md ${className}`}></div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 pt-32 space-y-12">
      <div className="space-y-4">
        <Skeleton className="h-12 w-3/4 md:w-1/2" />
        <Skeleton className="h-6 w-full md:w-2/3" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Skeleton className="h-64 rounded-[3rem]" />
        <Skeleton className="h-64 rounded-[3rem]" />
        <Skeleton className="h-64 rounded-[3rem]" />
      </div>
    </div>
  );
}
