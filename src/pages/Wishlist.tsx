import { useEffect, useState } from 'react';
import Layout from '../components/Layout.tsx';
import { useWishlist } from '../store/useWishlist.ts';
import { apiFetch } from '../lib/api.ts';
import ProductCard from '../components/ProductCard.tsx';
import { Heart, ShoppingBag } from 'lucide-react';
import { Button } from '../components/ui/button.tsx';
import { Link } from 'react-router-dom';

export default function Wishlist() {
  const { items: wishlistIds } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (wishlistIds.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      try {
        // Multi-fetch products or a specific endpoint
        // For simplicity, we fetch all and filter
        const all = await apiFetch('/products');
        setProducts(all.filter((p: any) => wishlistIds.includes(p._id)));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [wishlistIds]);

  if (wishlistIds.length === 0) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-32 text-center">
          <div className="flex justify-center mb-8 text-gray-100">
            <Heart className="h-24 w-24" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-4">YOUR WISHLIST IS EMPTY</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto uppercase tracking-widest text-sm">
            Save your favorite shells here to keep an eye on them.
          </p>
          <Link to="/products">
            <Button className="bg-black rounded-none h-14 px-10 font-bold tracking-widest">
              EXPLORE PRODUCTS
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="mb-12">
          <h1 className="text-5xl font-black tracking-tighter uppercase mb-2">My Wishlist</h1>
          <p className="text-gray-500 text-sm tracking-widest uppercase">{products.length} Favorites Saved</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-[3/4] bg-gray-100 animate-pulse" />
                <div className="h-4 bg-gray-100 w-3/4 animate-pulse" />
              </div>
            ))
          ) : (
            products.map((p: any) => (
              <ProductCard key={p._id} product={p} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
