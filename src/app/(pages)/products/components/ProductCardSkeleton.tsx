import { memo } from "react";

const ProductCardSkeleton = memo(() => (
  <div className="overflow-hidden rounded-lg bg-card border border-border">
    <div className="aspect-square skeleton-shimmer" />
    <div className="p-4 space-y-2">
      <div className="h-3 w-16 skeleton-shimmer" />
      <div className="h-5 w-3/4 skeleton-shimmer" />
      <div className="h-4 w-full skeleton-shimmer" />
      <div className="h-5 w-20 skeleton-shimmer mt-1" />
    </div>
  </div>
));

ProductCardSkeleton.displayName = "ProductCardSkeleton";
export default ProductCardSkeleton;
