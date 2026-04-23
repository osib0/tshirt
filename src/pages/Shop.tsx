import { useEffect, useState, useMemo } from 'react';
import Layout from '../components/Layout.tsx';
import { apiFetch } from '../lib/api.ts';
import ProductCard from '../components/ProductCard.tsx';
import { Input } from '../components/ui/input.tsx';
import { Button } from '../components/ui/button.tsx';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs.tsx';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { category: urlCategory } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const query = new URLSearchParams();
        if (urlCategory && urlCategory !== 'All') query.append('category', urlCategory);
        if (search) query.append('search', search);

        const data = await apiFetch(`/products?${query.toString()}`);
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [urlCategory, search]);

  const categories = ['All', 'Men', 'Women', 'Oversized', 'Printed'];

  return (
    <Layout>
      <div className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-blue-600 font-bold tracking-[0.2em] text-[10px] uppercase mb-2 block">Premium Shells</span>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase mb-4">
            {urlCategory || 'THE COLLECTION'}
          </h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.2em] font-black">
            {products.length} Products Available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-64 space-y-12 sticky top-24">
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-900 border-b border-slate-100 pb-2">Filter By Search</h3>
              <div className="relative group">
                <Input 
                  placeholder="Find shell..." 
                  className="rounded-none border-slate-200 bg-white pl-10 h-12 focus-visible:ring-1 focus-visible:ring-blue-600 font-bold text-[10px] uppercase tracking-widest"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-900 border-b border-slate-100 pb-2">Categories</h3>
              <div className="flex flex-col space-y-4">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => navigate(c === 'All' ? '/products' : `/category/${c}`)}
                    className={`text-left text-[10px] font-black tracking-[0.1em] uppercase transition-all duration-300 ${
                      (urlCategory === c || (!urlCategory && c === 'All'))
                        ? 'text-blue-600 translate-x-2'
                        : 'text-slate-400 hover:text-slate-900 hover:translate-x-1'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-12">
              <div className="hidden md:block">
                <Tabs defaultValue="latest" className="w-auto">
                  <TabsList className="bg-slate-100 p-1 rounded-none h-12 inline-flex border border-slate-100">
                    <TabsTrigger value="latest" className="rounded-none px-6 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-blue-600 shadow-none">LATEST</TabsTrigger>
                    <TabsTrigger value="low" className="rounded-none px-6 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-blue-600 shadow-none">PRICE +</TabsTrigger>
                    <TabsTrigger value="high" className="rounded-none px-6 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-blue-600 shadow-none">PRICE -</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <Button variant="ghost" className="md:hidden border border-slate-200 rounded-none w-full flex justify-between uppercase font-black text-[10px] tracking-widest h-12 px-6">
                 <span>Filters</span>
                 <SlidersHorizontal className="h-4 w-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
              {loading ? (
                Array(6).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <div className="aspect-[3/4] bg-gray-100 animate-pulse" />
                    <div className="h-4 bg-gray-100 w-3/4 animate-pulse" />
                    <div className="h-4 bg-gray-100 w-1/2 animate-pulse" />
                  </div>
                ))
              ) : products.length > 0 ? (
                products.map((p: any) => (
                  <ProductCard key={p._id} product={p} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <p className="text-gray-400 uppercase tracking-widest font-bold">No products found for this criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
