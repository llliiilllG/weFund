import { useEffect, useState } from 'react';
import { createCampaign, updateCampaign } from '../api/campaigns.js';
import {
  fetchAdminUsers,
  fetchAdminCampaigns,
  adminDeleteUser,
  adminDeleteCampaign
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
  const [editingCampaign, setEditingCampaign] = useState(initialCampaign);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      const [adminCampaignsRes, adminUsersRes] = await Promise.all([fetchAdminCampaigns(), fetchAdminUsers()]);
      const list = Array.isArray(adminCampaignsRes.data) ? adminCampaignsRes.data : adminCampaignsRes.data.campaigns || [];
      setCampaigns(list);
      setUsers(adminUsersRes.data || []);
    } catch (error) {
      console.error(error);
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
    setLoading(true);
    try {
      if (editingCampaign._id) {
        await updateCampaign(editingCampaign._id, buildPayload(editingCampaign));
      } else {
        await createCampaign(buildPayload(editingCampaign));
      }
      setEditingCampaign(initialCampaign);
      await loadData();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCampaign = async (campaignId) => {
    await adminDeleteCampaign(campaignId);
    await loadData();
  };

  const handleDeleteUser = async (userId) => {
    await adminDeleteUser(userId);
    await loadData();
  };

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <div className="card">
        <h3>{editingCampaign._id ? 'Edit' : 'Create'} campaign</h3>
        <form onSubmit={handleCampaignSubmit}>
          <input
            placeholder="Title"
            value={editingCampaign.title}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, title: e.target.value })}
            required
          />
          <input
            placeholder="Category"
            value={editingCampaign.category}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, category: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={editingCampaign.description}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, description: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Goal"
            value={editingCampaign.targetAmount}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, targetAmount: Number(e.target.value) })}
          />
          <input
            placeholder="Image URL"
            value={editingCampaign.imageUrl}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, imageUrl: e.target.value })}
            required
          />
          <label>Deadline</label>
          <input
            type="date"
            value={editingCampaign.deadline?.slice?.(0, 10) || ''}
            onChange={(e) => setEditingCampaign({ ...editingCampaign, deadline: e.target.value })}
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {editingCampaign._id ? 'Update campaign' : 'Create campaign'}
          </button>
          {editingCampaign._id && (
            <button
              className="btn btn-secondary"
              type="button"
              style={{ marginLeft: '1rem' }}
              onClick={() => setEditingCampaign(initialCampaign)}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h3>Existing campaigns</h3>
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Goal</th>
              <th>Raised</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign._id}>
                <td>{campaign.title}</td>
                <td>${Number(campaign.targetAmount || 0).toLocaleString()}</td>
                <td>${Number(campaign.raisedAmount || 0).toLocaleString()}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => setEditingCampaign(campaign)}>
                    Edit
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleDeleteCampaign(campaign._id)}
                    style={{ marginLeft: '0.5rem' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Users</h3>
        <table className="table" style={{ marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button className="btn btn-secondary" onClick={() => handleDeleteUser(u._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminDashboardPage;
