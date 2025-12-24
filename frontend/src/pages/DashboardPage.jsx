import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import fallbackCampaigns from '../data/fallbackCampaigns.js';

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();

  const spotlight = useMemo(() => fallbackCampaigns.slice(0, 3), []);

  return (
    <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <section className="card dashboard-hero">
        <div>
          <p className="eyebrow">Hi {user?.name?.split(' ')[0] || 'there'} 👋</p>
          <h1>Craft your next wave of impact</h1>
          <p>
            Track pledges and explore curated campaigns across Nepal without leaving this workspace.
          </p>
          <div className="dashboard-cta">
            <Link to="/browse" className="btn btn-primary">
              Explore campaigns
            </Link>
          </div>
        </div>
        <div className="floating-insight">
          <div>
            <span>Donation history</span>
            <strong>View receipts</strong>
          </div>
        </div>
        <div className="floating-orb orb-one" />
        <div className="floating-orb orb-two" />
      </section>

      <section className="dashboard-quick-grid">
        <div className="card pulse-card">
          <h3>Giving snapshot</h3>
          <p>Jump into your history and download receipts anytime.</p>
          <Link to="/my-donations" className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
            View donations
          </Link>
        </div>
        <div className="card pulse-card">
          <h3>My donations</h3>
          <p>Download receipts and track pledges.</p>
          <Link to="/my-donations" className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
            View history
          </Link>
        </div>
        <div className="card pulse-card">
          <h3>Need ideas?</h3>
          <p>Jump into the Nepal impact directory and filter by region, cause, or urgency.</p>
          <Link to="/browse" className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
            Browse now
          </Link>
        </div>
        {isAdmin && (
          <div className="card pulse-card admin-card">
            <h3>Admin overview</h3>
            <p>Manage campaigns and users directly from the admin workspace.</p>
            <Link to="/admin" className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
              Open admin tools
            </Link>
          </div>
        )}
      </section>

      <section className="card">
        <p className="eyebrow">Spotlight campaigns</p>
        <h2 style={{ marginTop: 0 }}>Where the weFund community is rallying</h2>
        <div className="spotlight-grid">
          {spotlight.map((campaign) => (
            <div key={campaign._id} className="spotlight-card">
              <div
                className="spotlight-cover"
                style={{ backgroundImage: `linear-gradient(120deg, rgba(0,0,0,0.65), rgba(0,0,0,0.25)), url(${campaign.imageUrl})` }}
              >
                <p>{campaign.location}</p>
                <h3>{campaign.title}</h3>
              </div>
              <div className="spotlight-body">
                <p>{campaign.description}</p>
                <div className="spotlight-progress">
                  <div className="spotlight-progress-bar">
                    <span
                      style={{
                        width: `${Math.min(100, Math.round((campaign.stats.totalRaised / campaign.goalAmount) * 100))}%`
                      }}
                    />
                  </div>
                  <small>
                    Raised ${campaign.stats.totalRaised.toLocaleString()} of ${campaign.goalAmount.toLocaleString()}
                  </small>
                </div>
                <Link to={`/campaigns/${campaign._id}`} state={{ campaign }} className="btn btn-secondary spotlight-cta">
                  View details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
