import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import MainLayout from '../layouts/MainLayout';
import { waLink } from '../config/constants';
import { fadeUp, staggerContainer, inViewProps } from '../animations/variants';

const Contact = () => (
  <MainLayout>
    <Helmet>
      <title>Contact Us — Khanna Fabrics</title>
      <meta name="description" content="Visit Khanna Fabrics at Connaught Place, New Delhi. Call, email, or WhatsApp us." />
    </Helmet>
    <div className="section-padding">
      <div className="container-site max-w-4xl">
        <motion.div className="text-center mb-12" {...inViewProps} variants={fadeUp}>
          <p className="text-label text-terracotta mb-3">Get In Touch</p>
          <h1 className="text-section-heading text-bark">We're Here For You</h1>
        </motion.div>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12" variants={staggerContainer} {...inViewProps}>
          {[
            { icon: '📞', title: 'Call Us', lines: ['+91 98914 50729', '+91 81787 83492'] },
            { icon: '✉️', title: 'Email', lines: ['hello@khannafabrics.store'] },
            { icon: '📍', title: 'Visit Us', lines: ['Inner Circle, Connaught Place', 'New Delhi — 110001', 'Mon–Sat: 10:30 AM – 8 PM'] },
          ].map(card => (
            <motion.div key={card.title} variants={fadeUp} className="bg-white rounded-2xl border-hairline p-6 text-center">
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-display text-lg text-bark mb-2">{card.title}</h3>
              {card.lines.map(l => <p key={l} className="text-sm text-bark-medium font-body">{l}</p>)}
            </motion.div>
          ))}
        </motion.div>
        <motion.div className="text-center" {...inViewProps} variants={fadeUp}>
          <a href={waLink('Hi! I have a question about Khanna Fabrics.')} target="_blank" rel="noopener noreferrer"
            className="btn-base px-8 py-4 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#22c05c] inline-flex">
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </div>
  </MainLayout>
);

export default Contact;
