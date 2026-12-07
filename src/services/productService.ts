import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { FilterState, Product } from '../types';

/**
 * Product Data Service
 * Designed to be swapped with REST/GraphQL API calls when a backend is connected.
 */
export const productService = {
  getAllProducts(): Product[] {
    return PRODUCTS;
  },

  getCategories() {
    return CATEGORIES;
  },

  getAllBrands(): string[] {
    return Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
  },

  getProductBySlug(slug: string): Product | undefined {
    return PRODUCTS.find((p) => p.slug === slug);
  },

  getRelatedProducts(product: Product, limit = 4): Product[] {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    ).slice(0, limit);
  },

  filterProducts(filters: FilterState): Product[] {
    const query = filters.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }
      if (product.rating < filters.minRating) {
        return false;
      }
      if (filters.inStockOnly && !product.inStock) {
        return false;
      }
      if (filters.dealsOnly && (!product.originalPrice || product.originalPrice <= product.price)) {
        return false;
      }
      if (filters.newOnly && !product.isNewArrival) {
        return false;
      }
      if (query) {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesBrand = product.brand.toLowerCase().includes(query);
        const matchesCategory = product.categoryName.toLowerCase().includes(query);
        const matchesDesc = product.shortDescription.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCategory && !matchesDesc) {
          return false;
        }
      }
      return true;
    });

    return filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'rating':
          return b.rating - a.rating;
        case 'popular':
        default:
          return b.reviewCount - a.reviewCount;
      }
    });
  },

  getSearchSuggestions(query: string, limit = 6): Product[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    ).slice(0, limit);
  },
};
