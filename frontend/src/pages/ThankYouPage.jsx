import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

const ThankYouPage = () => {
  const { state } = useLocation();
  const donations = state?.donations || [];
  const cartLookup = Object.fromEntries((state?.cart || []).map((item) => [item.campaignId, item]));
  const paymentMethod = state?.paymentMethod || 'card';
  const paymentStatus = state?.paymentStatus || 'confirmed';
  const [showPopup, setShowPopup] = useState(Boolean(state));

  useEffect(() => {
    setShowPopup(Boolean(state));
  }, [state]);

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      {showPopup && (
        <div
          className="thankyou-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thankyou-title"
          onClick={() => setShowPopup(false)}
        >
          <div className="thankyou-modal" onClick={(event) => event.stopPropagation()}>
            <h2 id="thankyou-title">Thank you for your donation!</h2>
            <p>Your support helps this campaign move forward.</p>
            {state?.amount !== undefined && (
              <p>Donation total: ${Number(state.amount || 0).toFixed(2)}</p>
            )}
            <button className="btn btn-primary" onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
      <h2>Thank you for giving!</h2>
      {state?.amount !== undefined && <p>Total pledged: ${Number(state.amount || 0).toFixed(2)}</p>}
      <p>We recorded the donations in your dashboard.</p>
      <div className="card" style={{ marginTop: '1rem', boxShadow: 'none', border: '1px solid rgba(42, 36, 30, 0.12)' }}>
        <h3 style={{ marginTop: 0 }}>Payment details</h3>
        <p style={{ margin: 0 }}>Method: {paymentMethod.toUpperCase()}</p>
        <p style={{ margin: 0 }}>
          Status:{' '}
          {paymentStatus === 'confirmed' ? (
            <strong style={{ color: 'green' }}>Confirmed</strong>
          ) : (
            <strong style={{ color: '#b45309' }}>Pending confirmation</strong>
          )}
        </p>
        {paymentStatus !== 'confirmed' && (
          <p style={{ marginTop: '0.75rem', color: 'rgba(42, 36, 30, 0.7)' }}>
            Mobile wallet payments can take a few minutes to settle. You can retry if it does not update.
          </p>
        )}
      </div>
      {donations.length > 0 && (
        <div>
          <h3>Donation breakdown</h3>
          <ul>
            {donations.map((donation) => {
              const cartItem = cartLookup[donation.campaign] || {};
              return (
                <li key={donation._id}>
                  {cartItem.title || donation.campaign?.title || 'Campaign'} • ${Number(donation.amount).toFixed(2)}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <Link to="/my-donations" className="btn btn-primary">
        View my donations
      </Link>
    </section>
  );
};

export default ThankYouPage;
