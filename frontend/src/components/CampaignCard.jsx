import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { donateToCampaign } from '../api/donations.js';

const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('idle');
  const target = Number(campaign.targetAmount ?? campaign.goalAmount ?? 0);
  const raised = Number(campaign.raisedAmount ?? campaign.stats?.totalRaised ?? 0);
  const progress = target ? Math.min(100, Math.round((raised / target) * 100)) : 0;
  const remaining = target ? Math.max(0, target - raised) : 0;
  const totalRaised = raised;

  const snippet = campaign.description ? `${campaign.description.slice(0, 120)}...` : 'Learn more about this campaign.';

  const quickDonate = async () => {
    setStatus('processing');
    try {
      await donateToCampaign(campaign._id || campaign.id, 50);
      setStatus('success');
      setTimeout(() => setStatus('idle'), 1500);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login');
      }
      setStatus('error');
      setTimeout(() => setStatus('idle'), 1500);
    }
  };

  return (
    <div className="card">
      <img src={campaign.imageUrl} alt={campaign.title} style={{ width: '100%', borderRadius: '12px', height: '180px', objectFit: 'cover' }} />
      <div style={{ marginTop: '1rem' }}>
        <span className="badge">{campaign.category}</span>
        <h3>{campaign.title}</h3>
        <p style={{ color: 'rgba(42, 36, 30, 0.8)', fontStyle: 'italic', margin: '0.25rem 0' }}>
          📍 {campaign.location || 'Nepal'}
        </p>
        <p>{snippet}</p>
        <div style={{ margin: '0.5rem 0' }}>
          <div style={{ height: '8px', background: 'rgba(42, 36, 30, 0.12)', borderRadius: '999px' }}>
            <div
              style={{
                width: `${progress}%`,
                height: '8px',
                borderRadius: '999px',
                background: 'linear-gradient(120deg, rgba(211, 106, 44, 0.9), rgba(240, 178, 76, 0.9))'
              }}
            />
          </div>
          <small style={{ display: 'block', marginTop: '0.4rem' }}>
            Raised ${totalRaised.toFixed(2)} • Remaining ${remaining.toFixed(2)}
          </small>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={quickDonate} disabled={status === 'processing'}>
            {status === 'processing' ? 'Donating...' : 'Quick Donate $50'}
          </button>
          <Link
            to={`/campaigns/${campaign._id}`}
            state={{ campaign }}
            className="btn btn-secondary"
            style={{ textAlign: 'center', flex: 1 }}
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
