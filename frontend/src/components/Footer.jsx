import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-semibold text-base mb-3">Get to Know Us</h3>
          <ul className="space-y-2 text-sm text-primary-container">
            <li><Link to="/" className="hover:underline">About OneStore</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-base mb-3">Connect with Us</h3>
          <ul className="space-y-2 text-sm text-primary-container">
            <li><a href="#" className="hover:underline">Facebook</a></li>
            <li><a href="#" className="hover:underline">Twitter</a></li>
            <li><a href="#" className="hover:underline">Instagram</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-base mb-3">Make Money with Us</h3>
          <ul className="space-y-2 text-sm text-primary-container">
            <li><Link to="/" className="hover:underline">Sell on OneStore</Link></li>
            <li><Link to="/" className="hover:underline">Become an Affiliate</Link></li>
            <li><Link to="/" className="hover:underline">Advertise Your Products</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-base mb-3">Let Us Help You</h3>
          <ul className="space-y-2 text-sm text-primary-container">
            <li><Link to="/profile" className="hover:underline">Your Account</Link></li>
            <li><Link to="/profile" className="hover:underline">Your Orders</Link></li>
            <li><Link to="/" className="hover:underline">Help</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-subnav py-6 text-center">
        <div className="flex items-center justify-center gap-1.5 mb-2">
          <span className="material-symbols-outlined text-[22px] text-secondary">shopping_bag</span>
          <span className="font-bold text-lg">One<span className="text-secondary">Store</span></span>
        </div>
        <p className="text-xs text-primary-container">
          © 2026 OneStore — Everything You Need, All in One Place
        </p>
      </div>
    </footer>
  );
}
