import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const CartPage = () => {
  const { items, updateAmount, updateItem, removeItem, subtotal, platformFee, total } = useCart();

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <h2>Donation cart</h2>
      {items.length === 0 && <p>Your cart is empty. Browse campaigns to begin.</p>}
      {items.map((item) => (
        <div key={item.campaignId} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <img src={item.imageUrl} alt={item.title} style={{ width: '120px', borderRadius: '12px' }} />
          <div style={{ flexGrow: 1 }}>
            <h3>{item.title}</h3>
            <label>Amount</label>
            <input
              type="number"
              value={item.amount}
              onChange={(e) => updateAmount(item.campaignId, Number(e.target.value))}
            />
            <label>Donation type</label>
            <select value={item.donationType} onChange={(e) => updateItem(item.campaignId, { donationType: e.target.value })}>
              <option value="one_time">One-time</option>
              <option value="monthly">Monthly</option>
            </select>
            <label>
              <input
                type="checkbox"
                checked={item.anonymous}
                onChange={(e) => updateItem(item.campaignId, { anonymous: e.target.checked })}
              />
              Anonymous
            </label>
          </div>
          <button className="btn btn-secondary" onClick={() => removeItem(item.campaignId)}>
            Remove
          </button>
        </div>
      ))}
      {items.length > 0 && (
        <div>
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Platform fee (3%): ${platformFee.toFixed(2)}</p>
          <h3>Total: ${total.toFixed(2)}</h3>
          <Link to="/checkout" className="btn btn-primary">
            Proceed to checkout
          </Link>
        </div>
      )}
    </section>
  );
};

export default CartPage;
