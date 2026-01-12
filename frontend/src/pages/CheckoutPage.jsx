import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { donateToCampaign } from '../api/donations.js';

const CheckoutPage = () => {
  const { items, subtotal, platformFee, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [qrData, setQrData] = useState('');
  const [cardForm, setCardForm] = useState({
    name: '',
    number: '',
    expiry: '',
    cvc: ''
  });

  if (items.length === 0) {
    return <p className="card">Your cart is empty.</p>;
  }

  const handleCheckout = async () => {
    if (selectedMethod === 'card') {
      const trimmedNumber = cardForm.number.replace(/\s+/g, '');
      if (!cardForm.name || !trimmedNumber || !cardForm.expiry || !cardForm.cvc) {
        setError('Please complete all card details.');
        return;
      }
      if (trimmedNumber.length < 13 || trimmedNumber.length > 19) {
        setError('Please enter a valid card number.');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/?\d{2}$/.test(cardForm.expiry.trim())) {
        setError('Expiry should be MM/YY.');
        return;
      }
      if (cardForm.cvc.trim().length < 3 || cardForm.cvc.trim().length > 4) {
        setError('CVC should be 3 or 4 digits.');
        return;
      }
    }

    setStatus('processing');
    setError('');
    try {
      const cartSnapshot = [...items];
      const totalCharge = total;
      const donations = [];

      for (const item of cartSnapshot) {
        const { data } = await donateToCampaign(item.campaignId, Number(item.amount || 0), {
          paymentMethod: selectedMethod
        });
        donations.push(data);
      }

      clearCart();
      navigate('/thank-you', {
        state: {
          donations,
          amount: totalCharge,
          cart: cartSnapshot,
          paymentMethod: selectedMethod,
          paymentStatus: selectedMethod === 'card' ? 'confirmed' : 'pending'
        }
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to complete checkout');
      setStatus('error');
    }
  };

  useEffect(() => {
    if (selectedMethod === 'card') {
      setQrData('');
      return;
    }
    const generate = async () => {
      try {
        const payload = JSON.stringify({
          cart: items.map((item) => ({ campaign: item.title, amount: item.amount })),
          amount: total,
          method: selectedMethod
        });
        const dataUrl = await QRCode.toDataURL(payload, { width: 220, margin: 1 });
        setQrData(dataUrl);
      } catch (qrErr) {
        console.error('QR generation failed', qrErr);
        setQrData('');
      }
    };
    generate();
  }, [items, total, selectedMethod]);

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
      <div className="payment-panel" style={{ marginTop: '1rem' }}>
        <h4 style={{ margin: 0 }}>Choose a payment option</h4>
        <div className="payment-methods">
          {[
            { id: 'card', label: 'Card (Visa/Mastercard)' },
            { id: 'esewa', label: 'eSewa' },
            { id: 'khalti', label: 'Khalti' }
          ].map((option) => (
            <button
              key={option.id}
              className={`payment-pill ${selectedMethod === option.id ? 'active' : ''}`}
              onClick={() => setSelectedMethod(option.id)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="payment-body">
          <div>
            <p style={{ margin: '0 0 0.5rem' }}>
              Pay <strong>${total.toFixed(2)}</strong> via {selectedMethod.toUpperCase()}.
            </p>
            <p style={{ marginTop: 0, color: 'rgba(63,45,31,0.8)' }}>
              {selectedMethod === 'card'
                ? 'Enter your card details to confirm your donation.'
                : 'Scan the QR or continue to confirm your donation.'}
            </p>
            {selectedMethod === 'card' && (
              <div className="card-form">
                <label>Name on card</label>
                <input
                  placeholder="Aarav Sharma"
                  value={cardForm.name}
                  onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                />
                <label>Card number</label>
                <input
                  placeholder="4242 4242 4242 4242"
                  value={cardForm.number}
                  onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                  inputMode="numeric"
                />
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label>Expiry (MM/YY)</label>
                    <input
                      placeholder="09/26"
                      value={cardForm.expiry}
                      onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                      inputMode="numeric"
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label>CVC</label>
                    <input
                      placeholder="123"
                      value={cardForm.cvc}
                      onChange={(e) => setCardForm({ ...cardForm, cvc: e.target.value })}
                      inputMode="numeric"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
          {selectedMethod !== 'card' && (
            <div className="qr-box">
              {qrData ? <img src={qrData} alt="Payment QR" /> : <p>Generating QR...</p>}
              <small>Show this QR to pay via mobile wallets.</small>
            </div>
          )}
        </div>
      </div>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <button className="btn btn-primary" onClick={handleCheckout} disabled={status === 'processing'}>
        {status === 'processing' ? 'Processing payment...' : 'Confirm payment'}
      </button>
    </section>
  );
};

export default CheckoutPage;
