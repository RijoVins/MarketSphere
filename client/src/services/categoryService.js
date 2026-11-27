import { categories } from '@/data/categories';
import { products } from '@/data/products';

function withProductCount(category) {
  const productCount = products.filter((product) => product.category === category.slug).length;
  return { ...category, productCount };
}

export async function getCategories() {
  return categories.map(withProductCount);
}

export async function getCategoryBySlug(slug) {
  const category = categories.find((item) => item.slug === slug);
  return category ? withProductCount(category) : null;
}
