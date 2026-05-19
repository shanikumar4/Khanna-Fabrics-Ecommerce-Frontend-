import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import MainLayout from '../layouts/MainLayout';
import { motion } from 'framer-motion';
import { fadeUp } from '../animations/variants';

const NotFound = () => (
  <MainLayout>
    <Helmet><title>Page Not Found — Khanna Fabrics</title></Helmet>
    <div className="container-site py-32 text-center">
      <motion.div {...fadeUp} initial="initial" animate="animate">
        <p className="font-accent text-[8rem] font-light text-border leading-none">404</p>
        <h1 className="font-display text-4xl text-bark mb-4 -mt-4">Page not found</h1>
        <p className="text-bark-medium font-body mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn-base px-8 py-4 bg-terracotta text-white rounded-lg font-medium text-sm inline-flex">
          Return Home
        </Link>
      </motion.div>
    </div>
  </MainLayout>
);

export default NotFound;
