import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { fadeUp, staggerContainer, inViewProps } from '../animations/variants';

const timeline = [
  { year: '1982', event: 'Founded by Mr. Khanna in Connaught Place, New Delhi' },
  { year: '1990', event: 'Expanded to include premium Chikankari and hand-embroidered kurtas' },
  { year: '2000', event: 'Became a destination for Delhi\'s festive and bridal ethnic wear' },
  { year: '2010', event: 'Launched our co-ord sets and modern fusion ethnic line' },
  { year: '2024', event: 'Now serving customers across India — online and offline' },
];

const values = [
  { icon: '🧵', title: 'Honest Craft', desc: 'Every fabric we stock is chosen by hand. If it doesn\'t pass our standard, it doesn\'t reach you.' },
  { icon: '🤝', title: 'Personal Service', desc: 'We believe shopping is personal. Our team is always one WhatsApp away.' },
  { icon: '🌿', title: 'Slow Fashion', desc: 'We don\'t chase trends. We choose pieces built to last and age beautifully.' },
];

const About = () => (
  <MainLayout>
    <Helmet>
      <title>About Khanna Fabrics — Est. 1982, Connaught Place</title>
      <meta name="description" content="Learn about Khanna Fabrics — 40 years of premium women's ethnic wear from Connaught Place, New Delhi." />
    </Helmet>

    {/* Hero — -mt-24 cancels main's pt-24, pt-40 gives breathing room below the fixed header */}
    <section className="relative bg-bark -mt-24 pt-40 pb-28 md:pb-40 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,theme(colors.gold.DEFAULT),transparent_60%)]" />
      <div className="container-site relative text-center">
        <motion.div variants={staggerContainer} initial="initial" animate="animate">
          <motion.p variants={fadeUp} className="text-label text-gold mb-4">Est. 1982</motion.p>
          <motion.h1 variants={fadeUp} className="text-hero text-cream mb-6">Our Story</motion.h1>
          <motion.p variants={fadeUp} className="text-lg text-cream/60 font-body max-w-xl mx-auto leading-relaxed">
            Forty years of dressing Delhi's women in fabrics that speak softly and last lifetimes.
          </motion.p>
        </motion.div>
      </div>
    </section>

    {/* Story text */}
    <section className="section-padding bg-white">
      <div className="container-site max-w-3xl">
        <motion.div className="prose prose-lg text-bark-medium font-body space-y-6" {...inViewProps} variants={fadeUp}>
          <p className="text-lg leading-relaxed">
            Khanna Fabrics was born from a simple belief: every woman deserves to wear something that
            makes her feel herself. In 1982, when our founder set up shop in the inner circle of
            Connaught Place, he carried that belief into every piece he chose.
          </p>
          <p className="text-lg leading-relaxed">
            The city has changed. Fashion has changed. But our approach hasn't. We still handpick
            every kurta, every dupatta, every length of fabric. We still know our customers by name.
            And we still believe that the right piece of clothing can carry a woman through any chapter of her life.
          </p>
          <p className="text-lg leading-relaxed text-bark font-medium">
            Today, 474+ reviews later, we carry that same promise — now online.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Timeline */}
    <section className="section-padding bg-cream-dark">
      <div className="container-site max-w-2xl">
        <motion.h2 className="text-section-heading text-bark mb-12 text-center" {...inViewProps} variants={fadeUp}>
          Four Decades
        </motion.h2>
        <motion.div className="space-y-8" variants={staggerContainer} {...inViewProps}>
          {timeline.map(({ year, event }) => (
            <motion.div key={year} variants={fadeUp} className="flex gap-6">
              <div className="shrink-0 w-16 text-right">
                <span className="font-accent text-sm text-terracotta">{year}</span>
              </div>
              <div className="w-px bg-border relative">
                <div className="absolute top-1.5 -left-1.5 w-3 h-3 rounded-full bg-terracotta" />
              </div>
              <p className="text-bark-medium font-body text-sm leading-relaxed pt-0.5">{event}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding bg-white">
      <div className="container-site">
        <motion.h2 className="text-section-heading text-bark text-center mb-12" {...inViewProps} variants={fadeUp}>
          What We Believe
        </motion.h2>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={staggerContainer} {...inViewProps}>
          {values.map(v => (
            <motion.div key={v.title} variants={fadeUp} className="text-center p-8 bg-cream-dark rounded-2xl">
              <div className="text-4xl mb-4">{v.icon}</div>
              <h3 className="font-display text-xl text-bark mb-3">{v.title}</h3>
              <p className="text-bark-medium font-body text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Map / Store visit CTA */}
    <section className="section-padding bg-bark text-center">
      <div className="container-site max-w-xl">
        <motion.div {...inViewProps} variants={fadeUp}>
          <h2 className="font-display text-3xl text-cream mb-4">Visit Us</h2>
          <p className="text-cream/60 font-body mb-2">Inner Circle, Connaught Place, New Delhi — 110001</p>
          <p className="text-cream/60 font-body mb-8">Mon – Sat: 10:30 AM – 8:00 PM</p>
          <Link
            to="/contact"
            className="btn-base px-8 py-4 border border-cream/40 text-cream rounded-lg text-sm font-medium hover:bg-cream/10"
          >
            Get Directions
          </Link>
        </motion.div>
      </div>
    </section>
  </MainLayout>
);

export default About;
