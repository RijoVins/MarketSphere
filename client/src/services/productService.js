import { products } from '@/data/products';
import { sellers } from '@/data/sellers';
import { categories } from '@/data/categories';
import { homepageContent } from '@/data/homepage';

// Every function is async and returns API-shaped data, so components won't change
// when these bodies are replaced with real requests, e.g.
//   const { data } = await apiClient.get('/products', { params: { category, q } });

// Adds the related seller and category name, as the API will do when it populates references.
function withRelations(product) {
  const seller = sellers.find((item) => item.id === product.sellerId);
  const category = categories.find((item) => item.slug === product.category);
  return {
    ...product,
    categoryName: category?.name ?? product.category,
    seller: seller ? { id: seller.id, name: seller.name } : null,
  };
}

function matchesQuery(product, query) {
  const searchable = `${product.name} ${product.brand} ${product.category}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => searchable.includes(word));
}

export async function getProducts({ category, query } = {}) {
  return products
    .filter((product) => !category || product.category === category)
    .filter((product) => !query || matchesQuery(product, query))
    .map(withRelations);
}

export async function getProductById(productId) {
  const product = products.find((item) => item.id === productId);
  return product ? withRelations(product) : null;
}

export async function getProductsByIds(productIds) {
  return productIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean)
    .map(withRelations);
}

export async function getFeaturedProducts() {
  return getProductsByIds(homepageContent.featured.productIds);
}

export async function getNewArrivals(limit = 8) {
  return [...products]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
    .map(withRelations);
}

export async function getRelatedProducts(product, limit = 4) {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit)
    .map(withRelations);
}
