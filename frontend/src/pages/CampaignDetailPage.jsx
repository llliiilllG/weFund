import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import QRCode from 'qrcode';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { fetchCampaign } from '../api/campaigns.js';
import { fetchDonationStats, donateToCampaign } from '../api/donations.js';
import StripeCardForm from '../components/StripeCardForm.jsx';
import fallbackCampaigns from '../data/fallbackCampaigns.js';

const presetAmounts = [25, 50, 100, 250];
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const CampaignDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const preloaded = location.state?.campaign || fallbackCampaigns.find((c) => c._id === id);
  const [campaign, setCampaign] = useState(preloaded || null);
  const [stats, setStats] = useState(preloaded?.stats || null);
  const [loading, setLoading] = useState(!preloaded);
  const [customAmount, setCustomAmount] = useState(50);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [qrData, setQrData] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(50);
  const totalRaised = Number(stats?.totalAmount ?? campaign?.raisedAmount ?? campaign?.stats?.totalRaised ?? 0);
  const goal = Number(campaign?.targetAmount ?? campaign?.goalAmount ?? 0);
  const remaining = Math.max(0, goal - totalRaised);
  const formattedAmount = useMemo(() => Number(customAmount || 0), [customAmount]);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchCampaign(id);
        setCampaign(data);
        try {
          const statsRes = await fetchDonationStats(id);
          setStats(statsRes.data);
        } catch (err) {
          // stats optional
        }
      } catch (error) {
        console.error(error);
        const fallbackEntry = fallbackCampaigns.find((c) => c._id === id);
        if (fallbackEntry) {
          setCampaign(fallbackEntry);
          setStats(fallbackEntry.stats || null);
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading && !campaign) return <p>Loading campaign...</p>;
  if (!campaign) return <p>Campaign not found.</p>;

  const handleAdd = (amount) => {
    setCustomAmount(amount);
    setSelectedPreset(amount);
  };

  const handleDonate = async (amount) => {
    if (!amount || amount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    setError('');
    setShowPayment(true);
    setSelectedMethod('card');
  };

  const handleWalletPayment = async () => {
    if (selectedMethod === 'card') return;
    setStatus('processing');
    setError('');
    try {
      const { data } = await donateToCampaign(campaign._id || campaign.id, formattedAmount, {
        message,
        paymentMethod: selectedMethod
      });
      const nextTotal = Number(stats?.totalAmount ?? campaign?.raisedAmount ?? 0) + formattedAmount;
      const nextDonors = Number(stats?.totalDonors ?? 0) + 1;
      setStats((prev) => ({
        totalAmount: nextTotal,
        totalDonors: nextDonors,
        averageDonation: nextDonors ? (nextTotal / nextDonors).toFixed(2) : 0
      }));
      setCampaign((prev) =>
        prev
          ? {
              ...prev,
              raisedAmount: Number(prev.raisedAmount || 0) + formattedAmount
            }
          : prev
      );
      setStatus('success');
      setShowPayment(false);
      setMessage('');
      navigate('/thank-you', {
        state: {
          donations: [data],
          amount: formattedAmount,
          paymentMethod: selectedMethod,
          paymentStatus: selectedMethod === 'card' ? 'confirmed' : 'pending',
          cart: [
            {
              campaignId: campaign._id || campaign.id,
              title: campaign.title,
              amount: formattedAmount
            }
          ]
        }
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Donation failed. Please try again.');
      setStatus('error');
    }
  };

  const handleCardSuccess = async () => {
    setStatus('processing');
    setError('');
    try {
      const { data } = await donateToCampaign(campaign._id || campaign.id, formattedAmount, {
        message,
        paymentMethod: 'card'
      });
      const nextTotal = Number(stats?.totalAmount ?? campaign?.raisedAmount ?? 0) + formattedAmount;
      const nextDonors = Number(stats?.totalDonors ?? 0) + 1;
      setStats((prev) => ({
        totalAmount: nextTotal,
        totalDonors: nextDonors,
        averageDonation: nextDonors ? (nextTotal / nextDonors).toFixed(2) : 0
      }));
      setCampaign((prev) =>
        prev
          ? {
              ...prev,
              raisedAmount: Number(prev.raisedAmount || 0) + formattedAmount
            }
          : prev
      );
      setStatus('success');
      setShowPayment(false);
      setMessage('');
      navigate('/thank-you', {
        state: {
          donations: [data],
          amount: formattedAmount,
          paymentMethod: 'card',
          paymentStatus: 'confirmed',
          cart: [
            {
              campaignId: campaign._id || campaign.id,
              title: campaign.title,
              amount: formattedAmount
            }
          ]
        }
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Donation failed. Please try again.');
      setStatus('error');
    }
  };

  useEffect(() => {
    if (!showPayment || !formattedAmount || selectedMethod === 'card') {
      setQrData('');
      return;
    }
    const generate = async () => {
      try {
        const payload = JSON.stringify({
          campaign: campaign?.title,
          amount: formattedAmount,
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
  }, [showPayment, formattedAmount, selectedMethod, campaign?.title]);

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <img
            src={campaign.imageUrl}
            alt={campaign.title}
            style={{ width: '100%', borderRadius: '16px', objectFit: 'cover', maxHeight: '360px' }}
          />
          <h1>{campaign.title}</h1>
          <p>{campaign.description}</p>
          <p>
            Location: <strong>{campaign.location || 'Global'}</strong>
          </p>
          {stats && (
            <div style={{ marginTop: '1rem' }}>
              <p>Goal: ${goal.toLocaleString()} • Raised: ${totalRaised.toFixed(2)} • Remaining ${remaining.toFixed(2)}</p>
              {stats.totalDonors !== undefined && <p>Contributions logged: {stats.totalDonors}</p>}
              {stats.averageDonation !== undefined && <p>Avg donation: ${stats.averageDonation}</p>}
            </div>
          )}
          {campaign.detailPoints && (
            <div
              style={{
                marginTop: '1.5rem',
                background: 'rgba(42, 36, 30, 0.04)',
                borderRadius: '16px',
                padding: '1.25rem',
                border: '1px solid rgba(42, 36, 30, 0.12)'
              }}
            >
              <h3 style={{ marginTop: 0 }}>How your donation helps</h3>
              <ul>
                {campaign.detailPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div>
          <h3>Support this campaign</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                className="btn btn-secondary"
                onClick={() => handleAdd(amount)}
                style={{
                  borderColor: selectedPreset === amount ? 'var(--color-accent)' : undefined,
                  boxShadow: selectedPreset === amount ? '0 0 0 2px rgba(211, 106, 44, 0.18)' : undefined
                }}
              >
                ${amount}
              </button>
            ))}
          </div>
          <label>Custom amount</label>
          <input type="number" value={customAmount} onChange={(e) => setCustomAmount(Number(e.target.value))} />
          <label>Message (optional)</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} />
          <button
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
            onClick={() => handleDonate(customAmount)}
            disabled={status === 'processing'}
          >
            {status === 'processing' ? 'Processing...' : `Donate $${customAmount}`}
          </button>
          {showPayment && (
            <div className="payment-panel">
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
                    Pay <strong>${formattedAmount.toFixed(2)}</strong> via {selectedMethod.toUpperCase()}.
                  </p>
                  <p style={{ marginTop: 0, color: 'rgba(42, 36, 30, 0.8)' }}>
                    {selectedMethod === 'card'
                      ? 'Enter your card details to confirm your donation.'
                      : 'Scan the QR or continue to confirm your donation.'}
                  </p>
                  {selectedMethod !== 'card' && (
                    <p style={{ marginTop: 0, color: 'rgba(42, 36, 30, 0.7)' }}>
                      Mobile wallet confirmations can take a few minutes. We will mark the donation as confirmed once it
                      settles.
                    </p>
                  )}
                  {selectedMethod === 'card' && (
                    <div>
                      {stripePromise ? (
                        <Elements stripe={stripePromise}>
                          <StripeCardForm
                            amount={formattedAmount}
                            campaignId={campaign._id || campaign.id}
                            onSuccess={handleCardSuccess}
                            onError={(message) => {
                              setError(message);
                              setStatus('error');
                            }}
                            onProcessing={(isProcessing) =>
                              setStatus((prev) =>
                                isProcessing ? 'processing' : prev === 'processing' ? 'idle' : prev
                              )
                            }
                            disabled={status === 'processing'}
                          />
                        </Elements>
                      ) : (
                        <p style={{ color: 'crimson' }}>
                          Stripe is not configured. Please set `VITE_STRIPE_PUBLISHABLE_KEY`.
                        </p>
                      )}
                    </div>
                  )}
                  {selectedMethod !== 'card' && (
                    <>
                      <button className="btn btn-primary" onClick={handleWalletPayment} disabled={status === 'processing'}>
                        {status === 'processing' ? 'Completing...' : 'Confirm payment'}
                      </button>
                      <button
                        className="btn btn-secondary"
                        style={{ marginLeft: '0.5rem' }}
                        onClick={() => setShowPayment(false)}
                        disabled={status === 'processing'}
                      >
                        Cancel
                      </button>
                    </>
                  )}
                  {selectedMethod === 'card' && (
                    <button
                      className="btn btn-secondary"
                      style={{ marginTop: '0.75rem' }}
                      onClick={() => setShowPayment(false)}
                      disabled={status === 'processing'}
                    >
                      Cancel
                    </button>
                  )}
                  {error && <p style={{ color: 'crimson' }}>{error}</p>}
                  {status === 'success' && <p style={{ color: 'green' }}>Thank you! Donation recorded.</p>}
                </div>
                {selectedMethod !== 'card' && (
                  <div className="qr-box">
                    {qrData ? <img src={qrData} alt="Payment QR" /> : <p>Generating QR...</p>}
                    <small>Show this QR to pay via mobile wallets.</small>
                  </div>
                )}
              </div>
            </div>
          )}
          {!showPayment && status === 'success' && <p style={{ color: 'green' }}>Thank you! Donation recorded.</p>}
          {!showPayment && error && <p style={{ color: 'crimson' }}>{error}</p>}
        </div>
      </div>
    </section>
  );
};

export default CampaignDetailPage;
