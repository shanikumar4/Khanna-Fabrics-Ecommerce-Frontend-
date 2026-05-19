import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import ProductGrid from '../components/product/ProductGrid';
import { getAllProducts } from '../api/products.api';
import { CATEGORIES, OCCASIONS, FABRICS, SIZES } from '../config/constants';
import { AdjustmentsHorizontalIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Drawer from '../components/ui/Drawer';
import Button from '../components/ui/Button';

const SORT_OPTIONS = [
  { label: 'Newest',         value: 'newest' },
  { label: 'Price: Low → High', value: 'price_asc' },
  { label: 'Price: High → Low', value: 'price_desc' },
  { label: 'Bestselling',    value: 'bestselling' },
];

const FilterPanel = ({ filters, onChange, onReset, onApply }) => (
  <div className="space-y-6">
    {/* Category */}
    <div>
      <p className="text-label text-bark-medium mb-3">Category</p>
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => onChange('category', filters.category === c ? '' : c)}
            className={`px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-colors ${filters.category === c ? 'bg-terracotta text-white border-terracotta' : 'border-border text-bark-medium hover:border-terracotta/50'}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>

    {/* Occasion */}
    <div>
      <p className="text-label text-bark-medium mb-3">Occasion</p>
      <div className="flex flex-wrap gap-2">
        {OCCASIONS.map(o => (
          <button
            key={o}
            onClick={() => onChange('occasion', filters.occasion === o ? '' : o)}
            className={`px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-colors ${filters.occasion === o ? 'bg-terracotta text-white border-terracotta' : 'border-border text-bark-medium hover:border-terracotta/50'}`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>

    {/* Fabric */}
    <div>
      <p className="text-label text-bark-medium mb-3">Fabric</p>
      <div className="flex flex-wrap gap-2">
        {FABRICS.map(f => (
          <button
            key={f}
            onClick={() => onChange('fabric', filters.fabric === f ? '' : f)}
            className={`px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-colors ${filters.fabric === f ? 'bg-terracotta text-white border-terracotta' : 'border-border text-bark-medium hover:border-terracotta/50'}`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>

    {/* Price Range */}
    <div>
      <p className="text-label text-bark-medium mb-3">Max Price: ₹{filters.maxPrice}</p>
      <input
        type="range"
        min={0} max={5000} step={100}
        value={filters.maxPrice}
        onChange={e => onChange('maxPrice', Number(e.target.value))}
        className="w-full accent-terracotta"
      />
      <div className="flex justify-between text-xs text-bark-light mt-1 font-body">
        <span>₹0</span><span>₹5,000</span>
      </div>
    </div>

    {/* Size */}
    <div>
      <p className="text-label text-bark-medium mb-3">Size</p>
      <div className="flex flex-wrap gap-2">
        {SIZES.map(s => (
          <button
            key={s}
            onClick={() => onChange('size', filters.size === s ? '' : s)}
            className={`w-14 py-1.5 rounded-lg text-xs font-body font-medium border text-center transition-colors ${filters.size === s ? 'bg-terracotta text-white border-terracotta' : 'border-border text-bark-medium hover:border-terracotta/50'}`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>

    <div className="flex gap-3 pt-2">
      <Button variant="outline" size="md" onClick={onReset} className="flex-1">Clear All</Button>
      {onApply && <Button variant="primary" size="md" onClick={onApply} className="flex-1">Apply Filters</Button>}
    </div>
  </div>
);

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [total, setTotal]       = useState(0);
  const [page, setPage]         = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    occasion: searchParams.get('occasion') || '',
    fabric:   '',
    size:     '',
    maxPrice: 5000,
    sort:     searchParams.get('sort') || 'newest',
    search:   searchParams.get('q') || '',
  });

  const LIMIT = 12;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        ...(filters.category && { category: filters.category }),
        ...(filters.sort     && { sort: filters.sort }),
        ...(filters.search   && { search: filters.search }),
        limit: LIMIT,
        page,
      };
      const data = await getAllProducts(params);
      const list = data.products || data.data || (Array.isArray(data) ? data : []);
      setProducts(list);
      setTotal(data.total || list.length);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleReset = () => {
    setFilters({ category: '', occasion: '', fabric: '', size: '', maxPrice: 5000, sort: 'newest', search: '' });
    setPage(1);
  };

  const activeFilterCount = [filters.category, filters.occasion, filters.fabric, filters.size]
    .filter(Boolean).length + (filters.maxPrice < 5000 ? 1 : 0);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <MainLayout>
      <Helmet>
        <title>Shop Women's Ethnic Wear — Khanna Fabrics</title>
        <meta name="description" content="Browse our complete collection of kurtas, sarees, suits, and more. Filter by fabric, occasion, and size." />
      </Helmet>

      <div className="container-site py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div>
            <h1 className="font-display text-3xl text-bark">
              {filters.category || 'All Collections'}
            </h1>
            {!loading && <p className="text-sm text-bark-light font-body mt-1">{total} pieces</p>}
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={filters.sort}
              onChange={e => handleFilterChange('sort', e.target.value)}
              className="border border-border rounded-lg px-4 py-2.5 text-sm font-body text-bark bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/30"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>

            {/* Filter button (mobile) */}
            <button
              className="lg:hidden flex items-center gap-2 border border-border rounded-lg px-4 py-2.5 text-sm font-body font-medium text-bark"
              onClick={() => setFilterOpen(true)}
            >
              <AdjustmentsHorizontalIcon className="w-4 h-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-terracotta text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {[filters.category, filters.occasion, filters.fabric, filters.size].filter(Boolean).map(f => (
              <span key={f} className="inline-flex items-center gap-1.5 bg-cream-dark border border-border rounded-full px-3 py-1.5 text-xs font-body text-bark-medium">
                {f}
                <button onClick={() => {
                  const key = filters.category === f ? 'category' : filters.occasion === f ? 'occasion' : filters.fabric === f ? 'fabric' : 'size';
                  handleFilterChange(key, '');
                }}>
                  <XMarkIcon className="w-3 h-3" />
                </button>
              </span>
            ))}
            <button onClick={handleReset} className="text-xs text-terracotta underline underline-offset-2 font-body font-medium">
              Clear all
            </button>
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-28">
              <h2 className="font-body font-semibold text-bark mb-6 text-sm">Filter & Sort</h2>
              <FilterPanel filters={filters} onChange={handleFilterChange} onReset={handleReset} />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <ProductGrid products={products} loading={loading} cols={3} />

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-full text-sm font-body font-medium transition-colors ${p === page ? 'bg-terracotta text-white' : 'border border-border text-bark-medium hover:border-terracotta/50'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer open={filterOpen} onClose={() => setFilterOpen(false)} side="bottom" title="Filters">
        <div className="p-6">
          <FilterPanel
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleReset}
            onApply={() => setFilterOpen(false)}
          />
        </div>
      </Drawer>
    </MainLayout>
  );
};

export default Products;
