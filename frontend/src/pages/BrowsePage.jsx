import { useEffect, useMemo, useState } from 'react';
import CampaignCard from '../components/CampaignCard.jsx';
import { fetchCampaigns } from '../api/campaigns.js';
import fallbackCampaigns from '../data/fallbackCampaigns.js';

const BrowsePage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ q: '', category: '', location: '', sort: 'newest' });

  const applyFallbackFilters = useMemo(
    () => (currentFilters) => {
      const filtered = fallbackCampaigns.filter((campaign) => {
        const matchesQuery =
          !currentFilters.q ||
          campaign.title?.toLowerCase().includes(currentFilters.q.toLowerCase()) ||
          campaign.description?.toLowerCase().includes(currentFilters.q.toLowerCase());
        const matchesCategory = !currentFilters.category || campaign.category === currentFilters.category;
        const matchesLocation =
          !currentFilters.location ||
          campaign.location?.toLowerCase().includes(currentFilters.location.toLowerCase());
        return matchesQuery && matchesCategory && matchesLocation;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (currentFilters.sort) {
          case 'funded':
            return b.stats.totalRaised - a.stats.totalRaised;
          case 'ending':
            return (a.endDate || 0) - (b.endDate || 0);
          case 'newest':
          default:
            return 0;
        }
      });

      return sorted;
    },
    []
  );

  const applyFilters = useMemo(
    () => (list) => {
      const filtered = list.filter((campaign) => {
        const matchesQuery =
          !filters.q ||
          campaign.title?.toLowerCase().includes(filters.q.toLowerCase()) ||
          campaign.description?.toLowerCase().includes(filters.q.toLowerCase());
        const matchesCategory = !filters.category || campaign.category === filters.category;
        const matchesLocation =
          !filters.location || campaign.location?.toLowerCase().includes(filters.location.toLowerCase());
        return matchesQuery && matchesCategory && matchesLocation;
      });

      const sorted = [...filtered].sort((a, b) => {
        switch (filters.sort) {
          case 'funded': {
            const aGoal = Number(a.targetAmount ?? a.goalAmount ?? 0);
            const bGoal = Number(b.targetAmount ?? b.goalAmount ?? 0);
            return bGoal - aGoal;
          }
          case 'ending':
            return new Date(a.deadline || a.endDate || 0) - new Date(b.deadline || b.endDate || 0);
          case 'newest':
          default:
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
      });

      return sorted;
    },
    [filters]
  );

  const loadCampaigns = async () => {
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchCampaigns();
      const source = Array.isArray(data) ? data : data.campaigns || [];
      const list = source.length === 0 ? applyFallbackFilters(filters) : applyFilters(source);
      setCampaigns(list);
    } catch (error) {
      console.error(error);
      setError('Could not load campaigns. Showing fallback data.');
      setCampaigns(applyFallbackFilters(filters));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCampaigns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <div className="card">
        <p style={{ letterSpacing: '0.05em', color: '#c08a52', fontWeight: 600 }}>NEPAL IMPACT DIRECTORY</p>
        <h2>Browse campaigns</h2>
        <p style={{ color: 'rgba(63,45,31,0.75)', marginTop: 0 }}>
          Every listing below is actively fundraising across Nepal — filter by category or location to dive deeper.
        </p>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        {!error && campaigns.length === 0 && !loading && (
          <p style={{ color: 'rgba(63,45,31,0.75)' }}>Loading campaigns...</p>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem' }}>
          <input name="q" value={filters.q} onChange={handleFilterChange} placeholder="Search by keyword" />
          <input name="location" value={filters.location} onChange={handleFilterChange} placeholder="Location" />
          <select name="category" value={filters.category} onChange={handleFilterChange}>
            <option value="">All categories</option>
            <option value="Social">Social</option>
            <option value="Medical">Medical</option>
            <option value="Food">Food</option>
            <option value="Environment">Environment</option>
            <option value="Startup">Startup</option>
            <option value="Other">Other</option>
          </select>
          <select name="sort" value={filters.sort} onChange={handleFilterChange}>
            <option value="newest">Newest</option>
            <option value="funded">Goal amount</option>
            <option value="ending">Ending soon</option>
          </select>
        </div>
      </div>
      <div className="grid">
        {campaigns.map((campaign) => (
          <CampaignCard key={campaign._id || campaign.id || campaign.title} campaign={campaign} />
        ))}
      </div>
      <p style={{ color: 'rgba(63,45,31,0.6)', marginTop: '0.5rem' }}>
        Showing {campaigns.length} campaign(s)
      </p>
      {campaigns.length === 0 && <p style={{ padding: '1rem' }}>No campaigns found. Try clearing filters or refresh.</p>}
      <button className="btn btn-secondary" onClick={() => loadCampaigns()} disabled={loading} style={{ marginTop: '1rem' }}>
        {loading ? 'Refreshing...' : 'Refresh results'}
      </button>
    </section>
  );
};

export default BrowsePage;
