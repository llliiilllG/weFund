import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { donateToCampaign } from '../api/donations.js';

const CheckoutPage = () => {
  const { items, subtotal, platformFee, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  if (items.length === 0) {
    return <p className="card">Your cart is empty.</p>;
  }

  const handleCheckout = async () => {
    setStatus('processing');
    setError('');
    try {
      const cartSnapshot = [...items];
      const totalCharge = total;
      const donations = [];

      for (const item of cartSnapshot) {
        const { data } = await donateToCampaign(item.campaignId, Number(item.amount || 0));
        donations.push(data);
      }

      clearCart();
      navigate('/thank-you', {
        state: {
          donations,
          amount: totalCharge,
          cart: cartSnapshot
        }
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to complete checkout');
      setStatus('error');
    }
  };

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <h2>Checkout</h2>
      <p>
        Donor: <strong>{user?.name}</strong>
      </p>
      <ul>
        {items.map((item) => (
          <li key={item.campaignId}>
            {item.title} — ${item.amount.toFixed(2)} ({item.donationType})
          </li>
        ))}
      </ul>
      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      <p>Platform fee: ${platformFee.toFixed(2)}</p>
      <h3>Total charge: ${total.toFixed(2)}</h3>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <button className="btn btn-primary" onClick={handleCheckout} disabled={status === 'processing'}>
        {status === 'processing' ? 'Processing payment...' : 'Confirm payment'}
      </button>
    </section>
  );
};

export default CheckoutPage;
