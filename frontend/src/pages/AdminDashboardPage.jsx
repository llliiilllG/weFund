import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { createCampaign, updateCampaign } from '../api/campaigns.js';
import {
  fetchAdminUsers,
  fetchAdminCampaigns,
  adminDeleteUser,
  adminDeleteCampaign,
  fetchPendingDonations,
  updateDonationStatus
} from '../api/admin.js';

const initialCampaign = {
  title: '',
  category: 'Startup',
  description: '',
  targetAmount: 10000,
  imageUrl: '',
  deadline: ''
};

const AdminDashboardPage = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [users, setUsers] = useState([]);
  const [pendingDonations, setPendingDonations] = useState([]);
  const [editingCampaign, setEditingCampaign] = useState(initialCampaign);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const loadData = async () => {
    setRefreshing(true);
    setErrorMessage('');
    try {
      const [adminCampaignsRes, adminUsersRes, pendingDonationsRes] = await Promise.all([
        fetchAdminCampaigns(),
        fetchAdminUsers(),
        fetchPendingDonations()
      ]);
      const list = Array.isArray(adminCampaignsRes.data) ? adminCampaignsRes.data : adminCampaignsRes.data.campaigns || [];
      setCampaigns(list);
      setUsers(adminUsersRes.data || []);
      setPendingDonations(pendingDonationsRes.data || []);
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to load admin data right now. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const buildPayload = (campaign) => ({
    title: campaign.title,
    category: campaign.category,
    description: campaign.description,
    targetAmount: Number(campaign.targetAmount),
    imageUrl: campaign.imageUrl,
    deadline: campaign.deadline
  });

  const handleCampaignSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setNotice('');
    setLoading(true);
    try {
      if (editingCampaign._id) {
        await updateCampaign(editingCampaign._id, buildPayload(editingCampaign));
      } else {
        await createCampaign(buildPayload(editingCampaign));
      }
      setEditingCampaign(initialCampaign);
      await loadData();
      setNotice(editingCampaign._id ? 'Campaign updated successfully.' : 'Campaign created successfully.');
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to save campaign changes right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCampaign = async (campaignId) => {
    if (!window.confirm('Delete this campaign? This action cannot be undone.')) return;
    setErrorMessage('');
    setNotice('');
    try {
      await adminDeleteCampaign(campaignId);
      await loadData();
      setNotice('Campaign deleted.');
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to delete campaign right now.');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Delete this user? This action cannot be undone.')) return;
    setErrorMessage('');
    setNotice('');
    try {
      await adminDeleteUser(userId);
      await loadData();
      setNotice('User deleted.');
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to delete user right now.');
    }
  };

  const handleDonationStatus = async (donationId, status) => {
    setErrorMessage('');
    setNotice('');
    try {
      await updateDonationStatus(donationId, status);
      await loadData();
      setNotice(`Donation ${status}.`);
    } catch (error) {
      console.error(error);
      setErrorMessage('Unable to update donation status right now.');
    }
  };

  const totalRaised = campaigns.reduce((sum, campaign) => sum + Number(campaign.raisedAmount || 0), 0);
  const activeCampaigns = campaigns.filter((campaign) => {
    if (!campaign.deadline) return true;
    const deadline = new Date(campaign.deadline);
    return !Number.isNaN(deadline.valueOf()) && deadline >= new Date();
  }).length;
  const isEditing = Boolean(editingCampaign._id);

  return (
    <div className="page-shell">
      <section className="page-section page-section--tools">
        <div className="page-content" aria-busy={loading || refreshing}>
          <div className="page-hero-grid">
            <div>
              <p className="section-eyebrow">Admin</p>
              <h1>Keep every campaign trusted and on track.</h1>
              <p className="scroll-lede">
                Review new fundraisers, manage users, and keep the weFund platform transparent.
              </p>
              <div className="scroll-actions admin-actions">
                <button className="btn btn-secondary" type="button" onClick={loadData} disabled={refreshing}>
                  {refreshing ? 'Refreshing...' : 'Refresh data'}
                </button>
                <Link to="/#browse" className="btn btn-primary">
                  View homepage
                </Link>
              </div>
              {errorMessage && (
                <p className="admin-alert" role="alert">
                  {errorMessage}
                </p>
              )}
              {notice && !errorMessage && (
                <p className="admin-feedback" role="status" aria-live="polite">
                  {notice}
                </p>
              )}
            </div>
            <div className="page-hero-panel">
              <div className="stat-grid">
                {[
                  { label: 'Campaigns', value: `${campaigns.length}` },
                  { label: 'Active fundraisers', value: `${activeCampaigns}` },
                  { label: 'Total raised', value: `$${totalRaised.toLocaleString()}` },
                  { label: 'Users', value: `${users.length}` }
                ].map((stat) => (
                  <div key={stat.label} className="stat-tile">
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
              <div className="hero-card">
                <p className="hero-card-title">Admin workflow</p>
                <h3>Review, verify, and publish with confidence.</h3>
                <p>Keep summaries clear, update deadlines, and confirm imagery before publishing.</p>
              </div>
            </div>
          </div>

          <div className="admin-grid">
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>{isEditing ? 'Edit campaign' : 'Create campaign'}</h3>
                {isEditing && <span className="badge">Editing</span>}
              </div>
              <form onSubmit={handleCampaignSubmit} aria-describedby="campaign-form-hint">
                <label htmlFor="campaign-title">Title</label>
                <input
                  id="campaign-title"
                  placeholder="Community health fundraiser"
                  value={editingCampaign.title}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, title: e.target.value })}
                  required
                />
                <label htmlFor="campaign-category">Category</label>
                <input
                  id="campaign-category"
                  placeholder="Medical, Education, or Social"
                  value={editingCampaign.category}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, category: e.target.value })}
                  required
                />
                <label htmlFor="campaign-description">Description</label>
                <textarea
                  id="campaign-description"
                  placeholder="Share the story, who it helps, and why now."
                  value={editingCampaign.description}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, description: e.target.value })}
                  required
                />
                <label htmlFor="campaign-goal">Goal amount</label>
                <input
                  id="campaign-goal"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="10000"
                  value={editingCampaign.targetAmount}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, targetAmount: Number(e.target.value) })}
                />
                <label htmlFor="campaign-image">Image URL</label>
                <input
                  id="campaign-image"
                  type="url"
                  placeholder="https://"
                  value={editingCampaign.imageUrl}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, imageUrl: e.target.value })}
                  required
                />
                <label htmlFor="campaign-deadline">Deadline</label>
                <input
                  id="campaign-deadline"
                  type="date"
                  value={editingCampaign.deadline?.slice?.(0, 10) || ''}
                  onChange={(e) => setEditingCampaign({ ...editingCampaign, deadline: e.target.value })}
                />
                <p id="campaign-form-hint" className="admin-note">
                  Use clear titles and high-quality images so donors can quickly trust the story.
                </p>
                <div className="admin-form-actions">
                  <button className="btn btn-primary" type="submit" disabled={loading}>
                    {isEditing ? 'Update campaign' : 'Create campaign'}
                  </button>
                  {isEditing && (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      onClick={() => setEditingCampaign(initialCampaign)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
            <div className="admin-panel">
              <h3>Review checklist</h3>
              <div className="feature-stack">
                {[
                  'Verify campaign description clarity and authenticity.',
                  'Ensure the cover image reflects the story.',
                  'Confirm goal amount and deadline accuracy.'
                ].map((item) => (
                  <div key={item} className="feature-row">
                    <span>•</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
              <p className="admin-note admin-note--spaced">
                Keep edits concise so donors can move quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section page-section--list">
        <div className="page-content">
          <div>
            <p className="section-eyebrow">Directory</p>
            <h2>Manage campaigns and users</h2>
            <p className="scroll-lede">Track activity and respond quickly to any needed updates.</p>
          </div>
          <div className="admin-table-grid">
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>Pending payment verifications</h3>
                <span className="badge">{pendingDonations.length} pending</span>
              </div>
              <p className="admin-note">
                Verify eSewa or Khalti donations once the wallet transfer is confirmed.
              </p>
              <div className="admin-table-wrap">
                <table className="table">
                  <caption className="sr-only">Pending donation verifications</caption>
                  <thead>
                    <tr>
                      <th scope="col">Donor</th>
                      <th scope="col">Campaign</th>
                      <th scope="col">Method</th>
                      <th scope="col">Amount</th>
                      <th scope="col">Date</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingDonations.length === 0 && (
                      <tr>
                        <td colSpan={6} className="admin-note">
                          No pending donations right now.
                        </td>
                      </tr>
                    )}
                    {pendingDonations.map((donation) => (
                      <tr key={donation._id}>
                        <td>
                          {donation.user?.name || 'Donor'}
                          <br />
                          <span className="admin-note">{donation.user?.email || 'No email'}</span>
                        </td>
                        <td>{donation.campaign?.title || 'Campaign'}</td>
                        <td>{donation.paymentMethod?.toUpperCase?.() || 'N/A'}</td>
                        <td>${Number(donation.amount || 0).toFixed(2)}</td>
                        <td>{new Date(donation.createdAt || Date.now()).toLocaleDateString()}</td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              className="btn btn-secondary"
                              type="button"
                              onClick={() => handleDonationStatus(donation._id, 'confirmed')}
                              disabled={refreshing}
                            >
                              Verify
                            </button>
                            <button
                              className="btn btn-secondary"
                              type="button"
                              onClick={() => handleDonationStatus(donation._id, 'rejected')}
                              disabled={refreshing}
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>Existing campaigns</h3>
                <span className="badge">{campaigns.length} total</span>
              </div>
              <div className="admin-table-wrap">
                <table className="table">
                  <caption className="sr-only">Campaign management table</caption>
                  <thead>
                    <tr>
                      <th scope="col">Title</th>
                      <th scope="col">Goal</th>
                      <th scope="col">Raised</th>
6:36:48 PM [vite] Pre-transform error: Failed to resolve import "@stripe/react-stripe-js" from "src/components/StripeCardForm.jsx". Does the file exist?                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.length === 0 && (
                      <tr>
                        <td colSpan={4} className="admin-note">
                          No campaigns available yet.
                        </td>
                      </tr>
                    )}
                    {campaigns.map((campaign) => (
                      <tr key={campaign._id}>
                        <td>{campaign.title}</td>
                        <td>${Number(campaign.targetAmount || 0).toLocaleString()}</td>
                        <td>${Number(campaign.raisedAmount || 0).toLocaleString()}</td>
                        <td>
                          <div className="admin-row-actions">
                            <button className="btn btn-secondary" onClick={() => setEditingCampaign(campaign)}>
                              Edit
                            </button>
                            <button
                              className="btn btn-secondary"
                              onClick={() => handleDeleteCampaign(campaign._id)}
                              disabled={refreshing}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="admin-panel">
              <div className="admin-panel-header">
                <h3>Users</h3>
                <span className="badge">{users.length} total</span>
              </div>
              <div className="admin-table-wrap">
                <table className="table">
                  <caption className="sr-only">User management table</caption>
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Email</th>
                      <th scope="col">Role</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 && (
                      <tr>
                        <td colSpan={4} className="admin-note">
                          No users available yet.
                        </td>
                      </tr>
                    )}
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.role}</td>
                        <td>
                          <div className="admin-row-actions">
                            <button
                              className="btn btn-secondary"
                              onClick={() => handleDeleteUser(u._id)}
                              disabled={refreshing}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
