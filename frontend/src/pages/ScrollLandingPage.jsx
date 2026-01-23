import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchCampaigns } from '../api/campaigns.js';
import { fetchMyDonations } from '../api/donations.js';
import Footer from '../components/Footer.jsx';

const ScrollLandingPage = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [loadingCampaigns, setLoadingCampaigns] = useState(true);
  const [campaignError, setCampaignError] = useState('');
  const [donationSummary, setDonationSummary] = useState({
    total: 0,
    count: 0,
    topCampaign: '—'
  });
  const [loadingDonations, setLoadingDonations] = useState(false);
  const carouselRef = useRef(null);
  const location = useLocation();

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

  const userFirstName = user?.name?.split(' ')[0] || 'there';
  const heroStats = user
    ? [
        { label: 'You donated', value: loadingDonations ? '—' : `$${donationSummary.total.toFixed(2)}` },
        { label: 'Receipts ready', value: loadingDonations ? '—' : `${donationSummary.count}` },
        { label: 'Active campaigns', value: `${totals.totalCampaigns}` }
      ]
    : [
        { label: 'Total raised', value: `$${totals.totalRaised.toLocaleString()}` },
        { label: 'Active campaigns', value: `${totals.totalCampaigns}` },
        { label: 'Avg. goal', value: `$${totals.avgGoal.toLocaleString()}` }
      ];


  const featuredCampaigns = useMemo(() => {
    if (campaigns.length === 0) return [];

    return [...campaigns]
      .map((campaign) => {
        const target = Number(campaign.targetAmount || 0);
        const raised = Number(campaign.raisedAmount || 0);
        const progressScore = target ? raised / target : 0;
        return { campaign, progressScore, raised };
      })
      .sort((a, b) => {
        if (b.progressScore !== a.progressScore) return b.progressScore - a.progressScore;
        return b.raised - a.raised;
      })
      .slice(0, 5)
      .map(({ campaign }) => campaign);
  }, [campaigns]);

  useEffect(() => {
    let isMounted = true;

    const loadCampaigns = async () => {
      try {
        const { data } = await fetchCampaigns();
        const list = Array.isArray(data) ? data : data.campaigns || [];
        if (isMounted) {
          setCampaigns(list);
          setCampaignError('');
        }
      } catch (error) {
        if (isMounted) {
          setCampaignError('Unable to load campaigns right now.');
        }
      } finally {
        if (isMounted) {
          setLoadingCampaigns(false);
        }
      }
    };

    loadCampaigns();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let isMounted = true;

    const loadDonations = async () => {
      setLoadingDonations(true);
      try {
        const { data } = await fetchMyDonations();
        const donations = data?.donations || [];
        const total = donations.reduce((sum, donation) => sum + Number(donation.amount || 0), 0);
        const top = donations.reduce((acc, donation) => {
          const title = donation.campaign?.title || 'Campaign';
          acc[title] = (acc[title] || 0) + Number(donation.amount || 0);
          return acc;
        }, {});
        const topEntry = Object.entries(top).sort((a, b) => b[1] - a[1])[0];

        if (isMounted) {
          setDonationSummary({
            total,
            count: donations.length,
            topCampaign: topEntry ? topEntry[0] : '—'
          });
        }
      } catch (error) {
        // ignore profile errors on landing
      } finally {
        if (isMounted) setLoadingDonations(false);
      }
    };

    loadDonations();
    return () => {
      isMounted = false;
    };
  }, [user]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, [location.hash]);

  const scrollCarousel = (direction) => {
    const container = carouselRef.current;
    if (!container) return;
    const distance = container.clientWidth * 0.85;
    container.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <div className="scroll-stack">
      <section id="home" className="scroll-section scroll-home">
        <div className="scroll-content scroll-hero">
          <div className="scroll-hero-text">
            <p className="section-eyebrow">
              {user ? `Welcome back, ${userFirstName}.` : 'Welcome to weFund.'}
            </p>
            <h1>Give with clarity. Grow with community.</h1>
            <p className="scroll-lede">
              Discover verified campaigns, track progress in real time, and make every donation count.
            </p>
            <div className="hero-tags">
              {['Verified causes', 'Transparent reporting', 'Community-first'].map((tag) => (
                <span key={tag} className="hero-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="scroll-actions">
              <a href="#browse" className="btn btn-primary">
                Explore campaigns
              </a>
              <Link to="/start-campaign" className="btn btn-secondary">
                Start a campaign
              </Link>
            </div>
          </div>
          <div className="scroll-hero-panel">
            <div className="stat-grid">
              {heroStats.map((stat) => (
                <div key={stat.label} className="stat-tile">
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                </div>
              ))}
            </div>
            <div className="hero-card">
              <p className="hero-card-title">Right now</p>
              <h3>{campaigns.length ? 'High-urgency campaigns need attention.' : 'New campaigns are loading.'}</h3>
              <p>Explore the latest stories and send help where it matters most.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="browse" className="scroll-section scroll-browse">
        <div className="scroll-content">
          <div className="browse-intro">
            <div className="browse-intro-text">
              <p className="section-eyebrow">Featured</p>
              <h2>Featured campaigns with real momentum.</h2>
              <p className="scroll-lede">
                Curated for progress, transparency, and impact. Open the full directory to search, filter, and explore
                every campaign.
              </p>
            </div>
            <div className="browse-cta">
              <Link to="/start-campaign" className="btn btn-primary">
                Start a campaign
              </Link>
              <Link to="/explore" target="_blank" rel="noreferrer" className="btn btn-secondary">
                View all
              </Link>
            </div>
          </div>
          {campaignError && <p style={{ color: 'crimson' }}>{campaignError}</p>}
          <div className="browse-carousel-header">
            <h3>Top picks right now</h3>
            <div className="carousel-controls">
              <button className="btn btn-secondary" type="button" onClick={() => scrollCarousel(-1)} aria-label="Scroll left">
                <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14.5 6l-6 6 6 6 1.4-1.4L11.3 12l4.6-4.6z" fill="currentColor" />
                </svg>
              </button>
              <button className="btn btn-secondary" type="button" onClick={() => scrollCarousel(1)} aria-label="Scroll right">
                <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9.5 6l6 6-6 6-1.4-1.4L12.7 12 8.1 7.4z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>
          <div className="browse-carousel" ref={carouselRef}>
            {loadingCampaigns && (
              <div className="ghost-tile">
                <h3>Loading campaigns</h3>
                <p>Pulling the latest campaigns from the weFund community.</p>
              </div>
            )}
            {!loadingCampaigns && featuredCampaigns.length === 0 && (
              <div className="ghost-tile">
                <h3>No campaigns found</h3>
                <p>Check back soon for new community fundraisers.</p>
              </div>
            )}
            {featuredCampaigns.map((campaign) => {
              const campaignId = campaign._id || campaign.id;
              return (
                <div key={campaignId} className="browse-tile browse-tile--carousel">
                  <div
                    className="browse-cover"
                    style={{ backgroundImage: `url(${campaign.imageUrl})` }}
                  />
                  <div className="browse-body">
                    <p className="spotlight-meta">{campaign.location || 'Nepal'}</p>
                    <h3>{campaign.title}</h3>
                    <p>{campaign.description}</p>
                    <div className="browse-footer">
                      <span className="badge">{campaign.category}</span>
                      <Link to={`/campaigns/${campaignId}`} state={{ campaign }} className="btn btn-secondary">
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="donations" className="scroll-section scroll-donations">
        <div className="scroll-content scroll-donations-grid">
          <div>
            <p className="section-eyebrow">My donations</p>
            <h2>Track receipts and impact in one place.</h2>
            <p className="scroll-lede">
              Keep every pledge, receipt, and campaign highlight together. Export your giving summary whenever you need
              it.
            </p>
            <div className="scroll-actions">
              <Link to="/my-donations" className="btn btn-primary">
                View my donations
              </Link>
              <a href="#browse" className="btn btn-secondary">
                Back to browse
              </a>
            </div>
          </div>
          <div className="donation-preview">
            {user ? (
              [
                {
                  label: 'Total donated',
                  value: `$${donationSummary.total.toFixed(2)}`,
                  note: 'Across all campaigns'
                },
                {
                  label: 'Receipts ready',
                  value: `${donationSummary.count}`,
                  note: 'Download anytime'
                },
                {
                  label: 'Top campaign',
                  value: donationSummary.topCampaign,
                  note: 'Most supported'
                }
              ].map((item) => (
                <div key={item.label} className="ghost-tile">
                  <span className="ghost-kicker">{item.label}</span>
                  <h3>{item.value}</h3>
                  <p>{item.note}</p>
                </div>
              ))
            ) : (
              <div className="ghost-tile">
                <span className="ghost-kicker">Sign in to personalize</span>
                <h3>Your donations live here.</h3>
                <p>Log in to see receipts, totals, and campaign highlights.</p>
              </div>
            )}
            {loadingDonations && (
              <div className="ghost-tile">
                <span className="ghost-kicker">Loading</span>
                <h3>Fetching your totals</h3>
                <p>Hang tight while we summarize your giving.</p>
              </div>
            )}
          </div>
        </div>
      </section>
      <section id="about" className="scroll-section scroll-about">
        <div className="scroll-content scroll-about-grid">
          <div>
            <p className="section-eyebrow">About us</p>
            <h2>We fund the stories that move communities forward.</h2>
            <p className="scroll-lede">
              weFund is built for clarity, transparency, and people-first fundraising. We verify every campaign,
              spotlight real progress, and keep every receipt organized so donors and creators stay aligned.
            </p>
            <div className="scroll-actions">
              <Link to="/about" className="btn btn-primary">
                Read our story
              </Link>
              <Link to="/start-campaign" className="btn btn-secondary">
                Start a campaign
              </Link>
            </div>
          </div>
          <div className="about-stack">
            {[
              {
                title: 'Verified trust',
                detail: 'Every campaign is reviewed before it goes live, so donors know where funds go.'
              },
              {
                title: 'Momentum updates',
                detail: 'We keep supporters updated with progress snapshots and milestone highlights.'
              },
              {
                title: 'Local-first impact',
                detail: 'From medical aid to community startups, we highlight the impact that matters here.'
              }
            ].map((item) => (
              <div key={item.title} className="about-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="scroll-footer">
        <Footer />
      </section>
    </div>
  );
};

export default ScrollLandingPage;
