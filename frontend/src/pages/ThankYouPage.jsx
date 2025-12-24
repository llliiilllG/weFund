import { useLocation, Link } from 'react-router-dom';

const ThankYouPage = () => {
  const { state } = useLocation();
  const donations = state?.donations || [];
  const cartLookup = Object.fromEntries((state?.cart || []).map((item) => [item.campaignId, item]));

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <h2>Thank you for giving!</h2>
      {state?.amount !== undefined && <p>Total pledged: ${Number(state.amount || 0).toFixed(2)}</p>}
      <p>We recorded the donations in your dashboard.</p>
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
