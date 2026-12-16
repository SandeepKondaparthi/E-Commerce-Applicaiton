import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

export default function MainLayout() {
  const { totalItems } = useCart();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar cartCount={totalItems} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
