export function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#ededeb] bg-white p-3">
      <div className="aspect-[4/5] w-full rounded-xl bg-[#f2f2ef]" />
      <div className="mt-4 space-y-2.5 px-1 pb-2">
        <div className="h-3 w-1/3 rounded bg-[#f2f2ef]" />
        <div className="h-4 w-4/5 rounded bg-[#ededeb]" />
        <div className="flex items-center justify-between pt-1">
          <div className="h-4 w-1/4 rounded bg-[#ededeb]" />
          <div className="h-8 w-8 rounded-full bg-[#f2f2ef]" />
        </div>
      </div>
    </div>
  );
}
