"use client";
import { useState, useCallback, memo } from "react";
import type { Product } from "@/app/types/product";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

interface Props {
  product: Product;
}

const ProductCard = memo(({ product }: Props) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);

  return (
    <Link
      href={`/products/${product.id}`}
      className="group block animate-fade-in"
    >
      <div className="overflow-hidden rounded-lg bg-card border border-border transition-shadow hover:shadow-lg">
        <div className="relative aspect-square overflow-hidden bg-muted">
          {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" />}
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
          {product.discountPercentage > 5 && (
            <Badge className="absolute left-3 top-3 bg-accent text-accent-foreground border-0">
              -{Math.round(product.discountPercentage)}%
            </Badge>
          )}
        </div>
        <div className="p-4 space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {product.category}
          </p>
          <h3 className="font-serif text-base font-semibold leading-tight line-clamp-1 text-card-foreground">
            {product.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-lg font-semibold text-foreground">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 5 && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
});

ProductCard.displayName = "ProductCard";
export default ProductCard;
