"use client";

import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useProduct } from "@/app/hooks/use-products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ImageCarousel from "@/app/(pages)/products/components/ImageCarousel";

const ClientProductDetail = () => {
  // route segment is named [detail], not [id]
  const { detail } = useParams<{ detail: string }>();
  const { data: product, isLoading } = useProduct(detail || "");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-8">
          <div className="h-6 w-24 skeleton-shimmer mb-6" />
          <div className="grid gap-8 md:grid-cols-2">
            <div className="aspect-square skeleton-shimmer rounded-lg" />
            <div className="space-y-4">
              <div className="h-4 w-20 skeleton-shimmer" />
              <div className="h-8 w-3/4 skeleton-shimmer" />
              <div className="h-20 w-full skeleton-shimmer" />
              <div className="h-8 w-32 skeleton-shimmer" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Produk tidak ditemukan.</p>
      </div>
    );
  }

  const discountedPrice =
    product.price * (1 - product.discountPercentage / 100);
  const inStock = product.stock > 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <Link href="/products">
          <Button
            variant="ghost"
            className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </Button>
        </Link>

        <div className="grid gap-8 md:grid-cols-2 animate-fade-in">
          <ImageCarousel images={product.images} title={product.title} />

          <div className="space-y-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {product.category.replace(/-/g, " ")}
            </p>

            <h1 className="font-serif text-3xl font-bold text-foreground">
              {product.title}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-accent">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              {product.brand && (
                <span className="text-sm text-muted-foreground">
                  • {product.brand}
                </span>
              )}
            </div>

            <p className="text-base leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-foreground">
                ${discountedPrice.toFixed(2)}
              </span>
              {product.discountPercentage > 5 && (
                <span className="text-lg text-muted-foreground line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge
                className={
                  inStock
                    ? "bg-success text-success-foreground border-0"
                    : "bg-destructive text-destructive-foreground border-0"
                }
              >
                {product.availabilityStatus ||
                  (inStock ? "In Stock" : "Out of Stock")}
              </Badge>
              {inStock && (
                <Badge variant="secondary">{product.stock} tersisa</Badge>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientProductDetail;
