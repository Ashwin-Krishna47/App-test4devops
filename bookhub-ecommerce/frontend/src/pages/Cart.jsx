import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { cartAPI, ordersAPI } from '../services/api';
import { useCartStore } from '../store/cartStore';

function Cart() {
  const [cart, setCartLocal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState('');
  const [placing, setPlacing] = useState(false);
  const { setCart: updateCartStore, clearCart } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => { fetchCart(); }, []);

  const fetchCart = async () => {
    try {
      const response = await cartAPI.get();
      setCartLocal(response.data);
      updateCartStore(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaceOrder = async () => {
    if (!address.trim()) { alert('Please enter shipping address'); return; }
    setPlacing(true);
    try {
      await ordersAPI.create({ shippingAddress: address });
      clearCart();
      alert('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  const total = cart.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

  if (loading) return <div className="text-center">Loading cart...</div>;

  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/books')} className="btn-primary">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      
      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div key={item.id} className="card flex items-center gap-4">
            <img src={item.imageUrl || 'https://via.placeholder.com/100x150'} alt={item.bookTitle}
              className="w-20 h-28 object-cover rounded" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.bookTitle}</h3>
              <p className="text-sm text-gray-600">{item.bookAuthor}</p>
              <p className="text-sm">Quantity: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-blue-600">${item.subtotal.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="text-xl font-bold mb-4">Order Summary</h3>
        <div className="space-y-2 mb-6">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-2">
            <span>Total</span>
            <span className="text-blue-600">${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Shipping Address</label>
          <textarea value={address} onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full shipping address..." className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            rows="3" required />
        </div>

        <button onClick={handlePlaceOrder} disabled={placing} className="w-full btn-primary disabled:opacity-50">
          {placing ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}

export default Cart;