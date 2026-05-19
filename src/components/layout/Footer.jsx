import { Link } from 'react-router-dom';
import { waLink } from '../../config/constants';

const footerLinks = {
  Collections: [
    { label: 'Kurtas & Co-ords', to: '/products?category=Kurtas' },
    { label: 'Sarees', to: '/products?category=Sarees' },
    { label: 'Suits', to: '/products?category=Suits' },
    { label: 'Dupattas', to: '/products?category=Dupattas' },
    { label: 'New Arrivals', to: '/products?sort=newest' },
  ],
  'Customer Care': [
    { label: 'Size Guide', to: '/size-guide' },
    { label: 'Return Policy', to: '/return-policy' },
    { label: 'Track Order', to: '/track-order' },
    { label: 'Contact Us', to: '/contact' },
    { label: 'FAQs', to: '/contact' },
  ],
  'Our Story': [
    { label: 'About Khanna Fabrics', to: '/about' },
    { label: 'Visit Our Store', to: '/contact' },
    { label: 'Privacy Policy', to: '/return-policy' },
    { label: 'Terms of Service', to: '/return-policy' },
  ],
};

const Footer = () => (
  <footer className="bg-bark text-cream/70 font-body">
    <div className="container-site py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand column */}
        <div className="flex flex-col gap-4">
          <span className="font-accent text-xl text-cream tracking-wider">Khanna Fabrics</span>
          <p className="text-sm leading-relaxed text-cream/60">
            Forty years of fine craft from the heart of Connaught Place.
            Premium women's ethnic wear, handpicked for her.
          </p>
          <div className="text-sm space-y-1 text-cream/60">
            <p>📍 Inner Circle, Connaught Place, New Delhi</p>
            <p>📞 +91 98914 50729</p>
            <p>✉️ hello@khannafabrics.store</p>
          </div>
          {/* Social */}
          <div className="flex gap-3 mt-2">
            <a href="https://instagram.com/khannafabrics" target="_blank" rel="noopener noreferrer"
               aria-label="Instagram" className="p-2 rounded-lg bg-cream/10 hover:bg-cream/20 transition-colors text-sm">
              IG
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer"
               aria-label="WhatsApp" className="p-2 rounded-lg bg-cream/10 hover:bg-cream/20 transition-colors text-sm">
              WA
            </a>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([section, links]) => (
          <div key={section}>
            <h3 className="text-label text-cream/50 mb-4">{section}</h3>
            <ul className="space-y-2.5">
              {links.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    {/* Bottom bar */}
    <div className="border-t border-cream/10">
      <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40">
        <p>© 2025 Khanna Fabrics. Made in India with ❤</p>
        <div className="flex items-center gap-2">
          <span>Secure payments via</span>
          <span className="font-semibold text-cream/60">Razorpay</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
