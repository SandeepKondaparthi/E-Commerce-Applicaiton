import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addressService, orderService } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';

const formatPrice = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, refreshCart } = useCart();
  const { success, error: showError } = useToast();
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: '', phone: '', addressLine1: '', addressLine2: '', city: '', state: '', pincode: '', isDefault: false,
  });

  useEffect(() => {
    addressService
      .getAll()
      .then((res) => {
        const list = res.data.data || [];
        setAddresses(list);
        const def = list.find((a) => a.isDefault) || list[0];
        if (def) setSelectedAddress(def.id);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const items = cart.items || [];
  const subtotal = Number(cart.subtotal || 0);
  const itemCount = cart.totalItems || 0;

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await addressService.create(newAddr);
      const addr = data.data;
      setAddresses((prev) => [...prev, addr]);
      setSelectedAddress(addr.id);
      setShowAddressForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add address');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      setError('Please select a delivery address');
      return;
    }
    if (items.length === 0) {
      setError('Your cart is empty');
      return;
    }
    setPlacing(true);
    setError('');
    try {
      const { data } = await orderService.place({
        addressId: selectedAddress,
        paymentMethod,
        paymentReference: paymentMethod === 'UPI' ? upiId || undefined : undefined,
      });
      await refreshCart();
      success(`Order placed! ${data.data.orderNumber}`);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center gap-4 mb-6">
        <Link to="/cart" className="text-on-surface-variant hover:text-primary">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h1 className="text-xl font-bold text-primary">Checkout ({itemCount} items)</h1>
        <span className="ml-auto text-xs text-success font-semibold flex items-center gap-1">
          <span className="material-symbols-outlined text-[16px]">lock</span>
          100% Secure Payments
        </span>
      </div>

      {error && (
        <div className="mb-4 p-3 rounded bg-error/10 text-error text-sm">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <section className="bg-surface rounded-lg border border-outline p-5">
            <h2 className="font-bold text-primary mb-4">1. Delivery Address</h2>
            <div className="space-y-3">
              {addresses.map((addr) => (
                <label
                  key={addr.id}
                  className={`flex gap-3 p-3 rounded-lg border cursor-pointer transition ${
                    selectedAddress === addr.id
                      ? 'border-secondary bg-secondary-container/30'
                      : 'border-outline hover:border-secondary/50'
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddress === addr.id}
                    onChange={() => setSelectedAddress(addr.id)}
                    className="mt-1 accent-secondary"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-primary">
                      {addr.fullName}
                      {addr.isDefault && (
                        <span className="text-xs bg-primary-container text-on-primary-container px-1.5 py-0.5 rounded ml-1">
                          Default
                        </span>
                      )}
                    </p>
                    <p className="text-on-surface-variant mt-0.5">
                      {addr.addressLine1}
                      {addr.addressLine2 ? `, ${addr.addressLine2}` : ''}, {addr.city}, {addr.state} – {addr.pincode}
                    </p>
                    <p className="text-on-surface-variant">Phone: {addr.phone}</p>
                  </div>
                </label>
              ))}
            </div>
            {!showAddressForm ? (
              <button
                type="button"
                onClick={() => setShowAddressForm(true)}
                className="mt-3 text-sm font-semibold text-secondary hover:underline"
              >
                + Add a new address
              </button>
            ) : (
              <form onSubmit={handleAddAddress} className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <input required placeholder="Full name" value={newAddr.fullName}
                  onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                  className="px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input required placeholder="Phone" value={newAddr.phone}
                  onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                  className="px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input required placeholder="Address line 1" value={newAddr.addressLine1}
                  onChange={(e) => setNewAddr({ ...newAddr, addressLine1: e.target.value })}
                  className="md:col-span-2 px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input placeholder="Address line 2" value={newAddr.addressLine2}
                  onChange={(e) => setNewAddr({ ...newAddr, addressLine2: e.target.value })}
                  className="md:col-span-2 px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input required placeholder="City" value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input required placeholder="State" value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  className="px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <input required placeholder="Pincode" value={newAddr.pincode}
                  onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                  className="px-3 py-2 border border-outline rounded outline-none focus:border-primary" />
                <div className="flex gap-2 items-center">
                  <button type="submit" className="px-4 py-2 rounded bg-secondary text-on-secondary font-semibold">Save</button>
                  <button type="button" onClick={() => setShowAddressForm(false)} className="px-4 py-2 rounded border border-outline">Cancel</button>
                </div>
              </form>
            )}
          </section>

          <section className="bg-surface rounded-lg border border-outline p-5">
            <h2 className="font-bold text-primary mb-4">2. Payment Method</h2>
            <div className="space-y-3">
              {['UPI', 'CARD', 'COD'].map((method) => (
                <label
                  key={method}
                  className={`flex gap-3 p-3 rounded-lg border cursor-pointer transition ${
                    paymentMethod === method ? 'border-secondary bg-secondary-container/30' : 'border-outline'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                    className="mt-1 accent-secondary"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-primary">
                      {method === 'UPI' && 'UPI (Google Pay, PhonePe, Paytm)'}
                      {method === 'CARD' && 'Credit or Debit Card'}
                      {method === 'COD' && 'Cash on Delivery'}
                    </p>
                    {method === 'UPI' && paymentMethod === 'UPI' && (
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi"
                        className="mt-2 w-full max-w-xs px-3 py-1.5 rounded border border-outline text-sm focus:border-primary outline-none"
                      />
                    )}
                    {method === 'COD' && (
                      <p className="text-xs text-on-surface-variant">Pay when you receive</p>
                    )}
                  </div>
                </label>
              ))}
            </div>
            <p className="text-xs text-on-surface-variant mt-3">
              * Payments are simulated for demonstration purposes.
            </p>
          </section>
        </div>

        <div className="bg-surface rounded-lg border border-outline p-5 h-fit sticky top-24">
          <h2 className="font-semibold text-primary mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between gap-2">
                <span className="text-on-surface-variant truncate">
                  {item.productName?.slice(0, 30)}… × {item.quantity}
                </span>
                <span className="tabular-nums shrink-0">{formatPrice(item.lineTotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-outline pt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subtotal</span>
              <span className="tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Delivery</span>
              <span className="text-success">FREE</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-1">
              <span>Total</span>
              <span className="tabular-nums text-primary">{formatPrice(subtotal)}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={placing || items.length === 0}
            className="mt-5 w-full py-3 rounded bg-secondary text-on-secondary font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            {placing ? 'Placing Order…' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
}
