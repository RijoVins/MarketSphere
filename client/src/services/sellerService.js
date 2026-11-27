import { sellers } from '@/data/sellers';
import { products } from '@/data/products';

export async function getSellers() {
  return sellers.map((seller) => ({
    ...seller,
    productCount: products.filter((product) => product.sellerId === seller.id).length,
  }));
}
