import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle }) => (
  <div className="min-h-screen bg-cream-dark flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      {/* Brand */}
      <div className="text-center mb-8">
        <Link to="/">
          <span className="font-accent text-2xl text-bark tracking-wider">Khanna Fabrics</span>
        </Link>
        {title && <h1 className="font-display text-2xl text-bark mt-4 mb-1">{title}</h1>}
        {subtitle && <p className="text-sm text-bark-medium font-body">{subtitle}</p>}
      </div>
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-card p-8 border-hairline">
        {children}
      </div>
      <p className="text-center text-xs text-bark-light mt-6 font-body">
        Est. 1982 · Connaught Place, New Delhi
      </p>
    </div>
  </div>
);

export default AuthLayout;
