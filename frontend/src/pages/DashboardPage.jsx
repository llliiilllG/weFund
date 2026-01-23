import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchCampaigns } from '../api/campaigns.js';

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const spotlight = useMemo(() => campaigns.slice(0, 3), [campaigns]);
  const totals = useMemo(() => {
    const totalRaised = campaigns.reduce((sum, campaign) => sum + Number(campaign.raisedAmount || 0), 0);
    const totalGoal = campaigns.reduce((sum, campaign) => sum + Number(campaign.targetAmount || 0), 0);
    const avgGoal = campaigns.length ? Math.round(totalGoal / campaigns.length) : 0;

    return {
      totalRaised,
      totalCampaigns: campaigns.length,
      avgGoal
    };
  }, [campaigns]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const { data } = await fetchCampaigns();
        const list = Array.isArray(data) ? data : data.campaigns || [];
        if (isMounted) setCampaigns(list);
      } catch (error) {
        // keep dashboard available even if campaign load fails
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <section className="page-section page-section--tools">
        <div className="page-content">
          <div className="page-hero-grid">
            <div>
              <p className="section-eyebrow">Dashboard</p>
              <h1>{user ? `Welcome back, ${user.name?.split(' ')[0] || 'there'}.` : 'Your giving workspace.'}</h1>
              <p className="scroll-lede">
                Jump into receipts, browse live campaigns, or open admin tools in seconds.
              </p>
              <div className="scroll-actions">
              <Link to="/#browse" className="btn btn-primary">
                Explore campaigns
              </Link>
                <Link to="/my-donations" className="btn btn-secondary">
                  My donations
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="btn btn-secondary">
                    Admin tools
                  </Link>
                )}
              </div>
            </div>
            <div className="page-hero-panel">
              <div className="stat-grid">
                {[
                  { label: 'Total raised', value: `$${totals.totalRaised.toLocaleString()}` },
                  { label: 'Active campaigns', value: `${totals.totalCampaigns}` },
                  { label: 'Avg. goal', value: `$${totals.avgGoal.toLocaleString()}` }
                ].map((stat) => (
                  <div key={stat.label} className="stat-tile">
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
              <div className="feature-stack">
                {[
                  'Download receipts instantly from your donation history.',
                  'Track which campaigns are close to their goals.',
                  'Stay updated with weekly impact summaries.'
                ].map((item) => (
                  <div key={item} className="feature-row">
                    <span>•</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="dashboard-grid">
            {[
              { title: 'Giving snapshot', detail: 'View receipts and donation totals instantly.', link: '/my-donations', label: 'View receipts' },
              { title: 'Campaign alerts', detail: 'See which campaigns are close to completion.', link: '/#browse', label: 'Browse campaigns' },
              { title: 'Saved causes', detail: 'Bookmark and revisit your favorite campaigns.', link: '/#browse', label: 'Open directory' }
            ].map((item) => (
              <div key={item.title} className="ghost-tile">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <Link to={item.link} className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
                  {item.label}
                </Link>
              </div>
            ))}
            {isAdmin && (
              <div className="ghost-tile">
                <h3>Admin overview</h3>
                <p>Manage campaigns and users directly from the admin workspace.</p>
                <Link to="/admin" className="btn btn-secondary" style={{ marginTop: '0.75rem' }}>
                  Open admin tools
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="page-section page-section--spotlight">
        <div className="page-content">
          <p className="section-eyebrow">Spotlight campaigns</p>
          <h2>Where the weFund community is rallying</h2>
          {loading && (
            <div className="ghost-tile">
              <h3>Loading spotlight</h3>
              <p>Fetching the latest campaigns for you.</p>
            </div>
          )}
          <div className="spotlight-strip">
            {spotlight.map((campaign) => {
              const target = Number(campaign.targetAmount || 0);
              const raised = Number(campaign.raisedAmount || 0);
              const progress = target ? Math.min(100, Math.round((raised / target) * 100)) : 0;

              return (
                <div key={campaign._id} className="spotlight-tile">
                  <div
                    className="spotlight-thumb"
                    style={{ backgroundImage: `url(${campaign.imageUrl})` }}
                  />
                  <div>
                    <p className="spotlight-meta">{campaign.location || 'Nepal'}</p>
                    <h4>{campaign.title}</h4>
                    <div className="spotlight-progress">
                      <span style={{ width: `${progress}%` }} />
                    </div>
                    <small>{progress}% funded</small>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
