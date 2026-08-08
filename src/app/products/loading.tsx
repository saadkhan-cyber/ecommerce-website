import { ProductGridSkeleton } from "@/components/ui/skeletons";

export default function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 py-8 animate-pulse space-y-8">
      <div className="space-y-2">
        <div className="h-8 bg-muted rounded w-48" />
        <div className="h-4 bg-muted rounded w-64" />
      </div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-9 bg-muted rounded w-20" />
        ))}
      </div>
      <ProductGridSkeleton count={8} />
    </div>
  );
}
