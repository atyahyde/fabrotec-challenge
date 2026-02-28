import { useQuery } from "@tanstack/react-query";
import type { Product, ProductsResponse } from "@/app/types/product";

const BASE = "https://dummyjson.com";

export function useProducts() {
  return useQuery<ProductsResponse>({
    queryKey: ["products"],
    queryFn: () => fetch(`${BASE}/products?limit=100`).then((r) => r.json()),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCategories() {
  return useQuery<string[]>({
    queryKey: ["categories"],
    queryFn: () =>
      fetch(`${BASE}/products/category-list`).then((r) => r.json()),
    staleTime: 10 * 60 * 1000,
  });
}

export function useProduct(id: string) {
  return useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => fetch(`${BASE}/products/${id}`).then((r) => r.json()),
    staleTime: 5 * 60 * 1000,
    enabled: !!id,
  });
}
