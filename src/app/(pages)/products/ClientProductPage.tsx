"use client";

import { useMemo, useState } from "react";
import { useProducts, useCategories } from "@/app/hooks/use-products";
import ProductCard from "@/app/(pages)/products/components/ProductCard";
import ProductCardSkeleton from "@/app/(pages)/products/components/ProductCardSkeleton";
import ProductFilters from "@/app/(pages)/products/components/ProductFilters";

const ClientProductPage = () => {
  const { data, isLoading } = useProducts();
  const { data: categories = [] } = useCategories();
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const filtered = useMemo(() => {
    if (!data?.products) return [];
    let items = data.products;
    if (category !== "all")
      items = items.filter((p) => p.category === category);
    if (sortOrder === "asc")
      items = [...items].sort((a, b) => a.price - b.price);
    else if (sortOrder === "desc")
      items = [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [data, category, sortOrder]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="container py-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Katalog Produk
          </h1>
          <ProductFilters
            categories={categories}
            selected={category}
            onSelect={setCategory}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />
        </div>
      </header>

      <main className="container py-8">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted-foreground">
              Menampilkan {filtered.length} produk
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filtered.length === 0 && (
              <p className="mt-12 text-center text-muted-foreground">
                Tidak ada produk ditemukan.
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default ClientProductPage;
