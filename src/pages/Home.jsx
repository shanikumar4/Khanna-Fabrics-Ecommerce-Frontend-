import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import ProductGrid from '../components/product/ProductGrid';
import { getAllProducts } from '../api/products.api';
import { waLink } from '../config/constants';
import { fadeUp, staggerContainer, imageReveal, inViewProps } from '../animations/variants';

// ── Collection cards data ───────────────────────────────────────────
const collections = [
  { title: 'Daily Wear', subtitle: 'Kurtas & Co-ords', to: '/products?category=Kurtas', color: '#C4922A' },
  { title: 'Festive Season', subtitle: 'Lehengas & Sarees', to: '/products?category=Sarees', color: '#8B4513' },
  { title: 'Wedding Chapter', subtitle: 'Bridal & Guest Wear', to: '/products?occasion=Wedding', color: '#6B5744' },
  { title: 'Office-Ready', subtitle: 'Ethnic Workwear', to: '/products?occasion=Office', color: '#4A7C59' },
];

// ── USP data ────────────────────────────────────────────────────────
const usps = [
  { icon: '🧵', title: 'Handpicked Fabrics', desc: 'Every piece curated from India\'s finest mills and artisans.' },
  { icon: '✂️', title: 'On-site Tailoring', desc: 'Expert alterations at our Connaught Place flagship store.' },
  { icon: '🏛️', title: 'Est. 1982 Heritage', desc: 'Forty years of dressing Delhi\'s women in fabrics that last.' },
];

const Home = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const [newData, bestData] = await Promise.all([
        getAllProducts({ sort: 'newest', limit: 8 }),
        getAllProducts({ limit: 6 }),
      ]);
      setNewArrivals(newData.products || newData.data || newData || []);
      setBestsellers(bestData.products || bestData.data || bestData || []);
    } catch {
      setNewArrivals([]);
      setBestsellers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  return (
    <MainLayout>
      <Helmet>
        <title>Khanna Fabrics — Premium Women's Ethnic Wear | Est. 1982</title>
        <meta name="description" content="Shop premium women's ethnic wear at Khanna Fabrics. Chikankari kurtas, sarees, suits & more. Est. 1982, Connaught Place, New Delhi." />
      </Helmet>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative h-screen flex items-end overflow-hidden">
        {/* Background — rich terracotta gradient as hero placeholder */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-bark via-terracotta-dark to-bark"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        >
          {/* Texture overlay */}
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Gradient overlay at bottom */}
        <div className="absolute inset-0 overlay-bottom-30" />

        {/* Decorative gold ring */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-gold/20 opacity-40" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 rounded-full border border-gold/10 opacity-30" />

        {/* Hero content */}
        <div className="relative z-10 container-site pb-20 md:pb-28">
          <motion.div
            className="max-w-2xl"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.p
              variants={fadeUp}
              className="text-label text-gold mb-6"
            >
              Est. 1982 · Connaught Place, New Delhi
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-hero text-white mb-6 font-display font-light"
            >
              Crafted for Her.<br />
              <em className="font-light not-italic text-gold">Rooted in</em> Heritage.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg text-white/70 font-body mb-10 max-w-md leading-relaxed"
            >
              Premium women's ethnic wear, handpicked from the finest fabrics.
              Forty years of trust from Delhi's homes.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link
                to="/products"
                className="btn-base px-8 py-4 bg-terracotta text-white rounded-lg font-medium hover:bg-terracotta-light active:scale-[0.98] text-sm"
              >
                Explore Collections
              </Link>
              <Link
                to="/about"
                className="btn-base px-8 py-4 border border-white/40 text-white rounded-lg font-medium hover:bg-white/10 text-sm"
              >
                Our Story
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0], opacity: scrollY > 50 ? 0 : 1 }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ── SHOP BY OCCASION ────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <motion.div className="text-center mb-12" {...inViewProps} variants={fadeUp}>
            <p className="text-label text-terracotta mb-3">Curated For You</p>
            <h2 className="text-section-heading text-bark">Shop by Occasion</h2>
            <p className="text-bark-medium mt-3 font-body max-w-md mx-auto">
              Dressed for every chapter of her story
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
            variants={staggerContainer}
            {...inViewProps}
          >
            {collections.map((col, i) => (
              <motion.div key={col.title} variants={fadeUp}>
                <Link
                  to={col.to}
                  className="group relative block overflow-hidden rounded-2xl aspect-[4/3] md:aspect-[16/9]"
                >
                  <div
                    className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundColor: col.color }}
                  >
                    {/* Pattern overlay */}
                    <div className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-bark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-label text-white/60 mb-1">{col.subtitle}</p>
                    <h3 className="font-display text-2xl md:text-3xl font-medium">{col.title}</h3>
                    <p className="text-sm mt-2 text-white/70 group-hover:text-white transition-colors font-body">
                      Shop Now →
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ─────────────────────────────────────────── */}
      <section className="section-padding bg-cream">
        <div className="container-site">
          <motion.div className="flex items-end justify-between mb-10" {...inViewProps} variants={fadeUp}>
            <div>
              <p className="text-label text-terracotta mb-2">Fresh Stock</p>
              <h2 className="text-section-heading text-bark">Just Arrived</h2>
            </div>
            <Link to="/products?sort=newest" className="text-sm font-body font-medium text-terracotta hover:underline underline-offset-2">
              View All →
            </Link>
          </motion.div>
          <ProductGrid products={newArrivals} loading={loading} cols={4} />
        </div>
      </section>

      {/* ── HERITAGE STORY ───────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <motion.div {...inViewProps} variants={fadeUp} className="max-w-lg">
              <p className="text-label text-terracotta mb-4">Our Heritage</p>
              <h2 className="text-section-heading text-bark mb-6">
                Forty Years of Fine Craft
              </h2>
              <p className="text-bark-medium font-body leading-relaxed mb-4">
                Since 1982, we have dressed Delhi's women in fabrics that speak softly and last
                lifetimes. From our flagship store in Connaught Place, every piece is chosen for
                its craftsmanship, its honesty of material, and its ability to make a woman feel herself.
              </p>
              <p className="text-bark-medium font-body leading-relaxed mb-8">
                What began as a small fabric shop has grown into a trusted name across generations —
                a place where mothers bring daughters to shop for their first salwar, their wedding trousseau,
                their everyday uniform.
              </p>
              <Link
                to="/about"
                className="btn-base px-6 py-3 border border-bark text-bark rounded-lg text-sm hover:bg-bark hover:text-cream transition-all"
              >
                Read Our Story →
              </Link>
            </motion.div>

            {/* Visual */}
            <motion.div {...inViewProps} variants={imageReveal} className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-cream-dark">
                <div className="w-full h-full bg-gradient-to-br from-bark via-terracotta-dark to-gold/30 flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="font-accent text-4xl font-medium">1982</p>
                    <p className="font-body text-sm text-white/60 mt-2 tracking-widest">ESTABLISHED</p>
                    <p className="font-body text-sm text-white/60">CONNAUGHT PLACE</p>
                  </div>
                </div>
              </div>
              {/* Floating stat */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-card-hover border-hairline">
                <p className="font-display text-3xl text-terracotta">4.7★</p>
                <p className="text-xs text-bark-light font-body">474+ reviews</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BESTSELLERS ──────────────────────────────────────────── */}
      <section className="section-padding bg-cream-dark">
        <div className="container-site">
          <motion.div className="text-center mb-12" {...inViewProps} variants={fadeUp}>
            <p className="text-label text-terracotta mb-3">Top Picks</p>
            <h2 className="text-section-heading text-bark">Our Bestsellers</h2>
          </motion.div>
          <ProductGrid products={bestsellers} loading={loading} cols={3} />
        </div>
      </section>

      {/* ── WHATSAPP CTA ─────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <motion.div
            className="bg-cream-dark rounded-3xl p-10 md:p-16 text-center max-w-2xl mx-auto"
            {...inViewProps}
            variants={fadeUp}
          >
            <div className="text-5xl mb-4">💬</div>
            <h2 className="font-display text-3xl text-bark mb-4">
              Prefer Personal Guidance?
            </h2>
            <p className="text-bark-medium font-body mb-8 leading-relaxed">
              Our in-store team is just a message away. Get sizing help, fabric advice,
              or a personal styling session — all over WhatsApp.
            </p>
            <a
              href={waLink('Hi! I\'d like help shopping at Khanna Fabrics.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-base px-8 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#22c05c] transition-colors inline-flex"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── USP STRIP ────────────────────────────────────────────── */}
      <section className="section-padding bg-cream">
        <div className="container-site">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            {...inViewProps}
          >
            {usps.map(usp => (
              <motion.div key={usp.title} variants={fadeUp} className="text-center">
                <div className="text-4xl mb-4">{usp.icon}</div>
                <h3 className="font-display text-xl text-bark mb-2">{usp.title}</h3>
                <p className="text-sm text-bark-medium font-body leading-relaxed">{usp.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────────────── */}
      <section className="bg-bark py-8">
        <div className="container-site">
          <div className="flex flex-wrap items-center justify-center gap-8 text-cream/60 text-sm font-body">
            {['Free delivery above ₹999', 'Easy 7-day returns', 'On-site tailoring at CP', 'Est. 1982 — 40+ years of trust', '4.7★ rated by 474+ customers', 'Secure payments via Razorpay'].map(t => (
              <span key={t} className="flex items-center gap-2">
                <span className="text-gold">✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default Home;
