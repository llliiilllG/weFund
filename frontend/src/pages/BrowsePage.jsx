import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchCampaigns } from '../api/campaigns.js';

const BrowsePage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ q: '', category: '', location: '', sort: 'newest' });
  const [page, setPage] = useState(1);
  const pageSize = 9;

  const filteredCampaigns = useMemo(() => {
    const filtered = campaigns.filter((campaign) => {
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
  }, [campaigns, filters]);

  const totalPages = Math.max(1, Math.ceil(filteredCampaigns.length / pageSize));
  const pagedCampaigns = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredCampaigns.slice(start, start + pageSize);
  }, [filteredCampaigns, page]);

  const loadCampaigns = async () => {
    if (loading) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchCampaigns();
      const source = Array.isArray(data) ? data : data.campaigns || [];
      setCampaigns(source);
    } catch (error) {
      console.error(error);
      setError('Could not load campaigns. Please try again.');
      setCampaigns([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  useEffect(() => {
    setPage(1);
  }, [filters]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="page-shell">
      <section className="page-section page-section--list page-section--scrollable">
        <div className="page-content page-scroll">
          <div>
            <div className="scroll-section-header">
              <p className="section-eyebrow">Explore</p>
              <div>
                <h1>Browse campaigns</h1>
                <p className="scroll-lede">
                  Search, filter, and sort active fundraisers to find the right cause to support.
                </p>
              </div>
            </div>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            <div className="browse-controls">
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
            <div className="scroll-actions">
              <button className="btn btn-secondary" onClick={() => loadCampaigns()} disabled={loading}>
                {loading ? 'Refreshing...' : 'Refresh results'}
              </button>
              <span style={{ color: 'rgba(42, 36, 30, 0.6)' }}>
                Showing {filteredCampaigns.length} campaign(s)
              </span>
            </div>
          </div>
          <div className="browse-grid browse-grid--wide">
            {loading && (
              <div className="ghost-tile">
                <h3>Loading campaigns</h3>
                <p>We are bringing in the latest campaigns.</p>
              </div>
            )}
            {!loading && filteredCampaigns.length === 0 && (
              <div className="ghost-tile">
                <h3>No campaigns found</h3>
                <p>Try clearing filters or refresh the list.</p>
              </div>
            )}
            {pagedCampaigns.map((campaign) => (
              <div key={campaign._id || campaign.id || campaign.title} className="browse-tile">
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
                    <Link to={`/campaigns/${campaign._id || campaign.id}`} state={{ campaign }} className="btn btn-secondary">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filteredCampaigns.length > 0 && (
            <div className="pagination-controls">
              <span className="pagination-info">
                Page {page} of {totalPages}
              </span>
              <div className="pagination-buttons">
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BrowsePage;
