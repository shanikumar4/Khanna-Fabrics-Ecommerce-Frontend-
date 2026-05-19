import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { getProductById } from '../api/products.api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import PriceDisplay from '../components/ui/PriceDisplay';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Accordion from '../components/ui/Accordion';
import QuantityStepper from '../components/ui/QuantityStepper';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { IMAGE_BASE_URL, waLink } from '../config/constants';
import { HeartIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';
import { fadeUp } from '../animations/variants';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [adding, setAdding] = useState(false);

  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = product ? isWishlisted(product._id) : false;

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then(data => {
        setProduct(data.product || data);
        setActiveImg(0);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToBag = async () => {
    if (!product) return;
    setAdding(true);
    await addItem({ ...product, selectedSize }, qty);
    setAdding(false);
  };

  const getImageUrl = (img) =>
    img?.startsWith('http') ? img : `${IMAGE_BASE_URL}/uploads/${img}`;

  if (loading) {
    return (
      <MainLayout>
        <div className="container-site py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ProductCardSkeleton />
            <div className="space-y-4 mt-8">
              {[60, 40, 80, 30, 50, 70].map((w, i) => (
                <div key={i} className={`h-4 rounded shimmer-bg`} style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <div className="container-site py-24 text-center">
          <h1 className="font-display text-3xl text-bark">Product not found</h1>
          <Link to="/products" className="mt-4 inline-block text-terracotta underline">Back to collections</Link>
        </div>
      </MainLayout>
    );
  }

  const images = product.images || [];

  const accordionItems = [
    {
      title: 'Product Description',
      content: product.description || 'No description available.',
    },
    {
      title: 'Fabric & Care',
      content: [
        product.fabric && `Fabric: ${product.fabric}`,
        product.careInstructions || 'Dry clean or hand wash recommended. Do not bleach.',
      ].filter(Boolean).join(' · '),
    },
    {
      title: 'Delivery & Returns',
      content: 'Free delivery on orders above ₹999. Easy 7-day returns. On-site tailoring available at our Connaught Place store.',
    },
    {
      title: 'Size & Fit Notes',
      content: 'This piece runs true to size. Refer to our size guide for measurements. Available for on-site alteration if needed.',
    },
  ];

  return (
    <MainLayout>
      <Helmet>
        <title>{product.name} — Khanna Fabrics</title>
        <meta name="description" content={product.description?.slice(0, 160)} />
      </Helmet>

      <div className="container-site py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-body text-bark-light mb-8">
          <Link to="/" className="hover:text-terracotta">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-terracotta">Collections</Link>
          {product.category && (
            <>
              <span>/</span>
              <Link to={`/products?category=${product.category}`} className="hover:text-terracotta">{product.category}</Link>
            </>
          )}
          <span>/</span>
          <span className="text-bark truncate max-w-[200px]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* ── LEFT: Image Gallery ─────────────────────────────── */}
          <div>
            {/* Main image */}
            <div className="aspect-portrait rounded-2xl overflow-hidden bg-cream-dark mb-3">
              {images[activeImg] ? (
                <img
                  src={getImageUrl(images[activeImg])}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-border flex items-center justify-center text-bark-light text-sm">
                  No image
                </div>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-16 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${activeImg === i ? 'border-terracotta' : 'border-transparent'}`}
                  >
                    <img src={getImageUrl(img)} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── RIGHT: Product Info ─────────────────────────────── */}
          <div className="lg:sticky lg:top-28 h-fit">
            <motion.div {...fadeUp}>
              {/* Badge */}
              {product.discountPrice && <Badge variant="sale" label="On Sale" className="mb-3" />}

              <h1 className="font-display text-3xl text-bark mb-2">{product.name}</h1>

              {/* Meta */}
              <p className="text-sm text-bark-light font-body mb-4">
                {product.fabric && `${product.fabric} · `}
                {product.brand && `By ${product.brand}`}
              </p>

              {/* Price */}
              <div className="mb-6">
                <PriceDisplay price={product.price} discountPrice={product.discountPrice} size="lg" />
              </div>

              {/* Sizes */}
              {product.sizes?.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-label text-bark-medium">Select Size</p>
                    <Link to="/size-guide" className="text-xs text-terracotta underline underline-offset-2">Size Guide</Link>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(s => (
                      <button
                        key={typeof s === 'string' ? s : s.label}
                        onClick={() => setSelectedSize(typeof s === 'string' ? s : s.label)}
                        className={`px-4 py-2 rounded-lg border text-sm font-body font-medium transition-colors ${
                          selectedSize === (typeof s === 'string' ? s : s.label)
                            ? 'bg-terracotta text-white border-terracotta'
                            : 'border-border text-bark-medium hover:border-terracotta/50'
                        }`}
                      >
                        {typeof s === 'string' ? s : s.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-label text-bark-medium mb-3">Quantity</p>
                <QuantityStepper value={qty} onChange={setQty} max={product.stock || 99} />
                {product.stock !== undefined && product.stock < 10 && (
                  <p className="text-xs text-terracotta mt-2">Only {product.stock} left in stock</p>
                )}
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3 mb-6">
                <Button
                  onClick={handleAddToBag}
                  loading={adding}
                  size="full"
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
                </Button>
                <Button
                  onClick={() => toggle(product._id)}
                  variant="outline"
                  size="full"
                  className="flex items-center justify-center gap-2"
                >
                  {wishlisted ? <HeartSolid className="w-4 h-4 text-terracotta" /> : <HeartIcon className="w-4 h-4" />}
                  {wishlisted ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </Button>
                <a
                  href={waLink(`Hi! I'm interested in: ${product.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-sm text-[#25D366] hover:underline font-body"
                >
                  💬 Order via WhatsApp
                </a>
              </div>

              {/* Accordion */}
              <Accordion items={accordionItems} />
            </motion.div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductDetail;
