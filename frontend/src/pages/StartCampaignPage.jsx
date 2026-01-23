import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCampaign } from '../api/campaigns.js';

const initialForm = {
  title: '',
  category: 'Social',
  description: '',
  targetAmount: 5000,
  deadline: '',
  imageUrl: '',
  location: '',
  preview: ''
};

const StartCampaignPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ loading: false, error: '', success: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'targetAmount' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.loading) return;
    setStatus({ loading: true, error: '', success: '' });
    try {
      await createCampaign({
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        targetAmount: Number(form.targetAmount || 0),
        deadline: form.deadline,
        imageUrl: form.imageUrl,
        location: form.location.trim()
      });
      setStatus({
        loading: false,
        error: '',
        success: 'Your campaign is submitted. Our team will review and publish it shortly.'
      });
      setForm(initialForm);
      setTimeout(() => navigate('/#browse'), 1400);
    } catch (error) {
      const message = error.response?.data?.message || 'Could not submit your campaign. Please try again.';
      setStatus({ loading: false, error: message, success: '' });
      if (error.response?.status === 401) {
        navigate('/login');
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setStatus({ loading: false, error: 'Please upload an image file.', success: '' });
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setStatus({ loading: false, error: 'Image must be under 4MB.', success: '' });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setForm((prev) => ({ ...prev, imageUrl: base64, preview: base64 }));
      setStatus({ loading: false, error: '', success: '' });
    };
    reader.readAsDataURL(file);
  };

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
        <p className="eyebrow">Start your donation campaign</p>
        <h2 style={{ marginTop: '0.35rem' }}>Launch a fundraiser in minutes</h2>
        <p style={{ color: 'rgba(42, 36, 30, 0.75)', maxWidth: '720px' }}>
          Share the story behind your campaign, set a goal, and publish a donation page that&apos;s easy to share.
          Once approved, donors can start contributing right away.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
            gap: '1rem',
            marginTop: '1.25rem'
          }}
        >
          {[
            { title: 'Tell your story', detail: 'Who benefits, where funds go, and why now.' },
            { title: 'Add visuals', detail: 'Use a strong cover image that represents your cause.' },
            { title: 'Set your goal', detail: 'Choose a realistic target and deadline donors can rally behind.' }
          ].map((item) => (
            <div
              key={item.title}
              className="card"
              style={{ boxShadow: 'none', border: '1px solid rgba(211, 106, 44, 0.2)', marginBottom: 0 }}
            >
              <h4 style={{ margin: '0 0 0.35rem 0' }}>{item.title}</h4>
              <p style={{ margin: 0, color: 'rgba(42, 36, 30, 0.7)' }}>{item.detail}</p>
            </div>
          ))}
        </div>
        <div className="floating-orb orb-one" />
        <div className="floating-orb orb-two" />
      </div>

      <div className="card">
        <h3>Campaign details</h3>
        <form onSubmit={handleSubmit}>
          <label>Campaign title</label>
          <input
            name="title"
            placeholder="Eg. Solar lanterns for Mustang"
            value={form.title}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="Social">Social</option>
            <option value="Medical">Medical</option>
            <option value="Food">Food</option>
            <option value="Environment">Environment</option>
            <option value="Startup">Startup</option>
            <option value="Other">Other</option>
          </select>

          <label>Location</label>
          <input name="location" placeholder="City, Province" value={form.location} onChange={handleChange} />

          <label>What donors will read</label>
          <textarea
            name="description"
            rows={5}
            placeholder="Explain the need, who benefits, and how funds will be used."
            value={form.description}
            onChange={handleChange}
            required
          />

          <label>Funding goal (NPR or USD)</label>
          <input
            type="number"
            name="targetAmount"
            placeholder="5000"
            min="0"
            value={form.targetAmount}
            onChange={handleChange}
            required
          />

          <label>Campaign deadline</label>
          <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required />

          <label>Cover image</label>
          <input type="file" accept="image/*" onChange={handleFileChange} required />
          {form.preview && (
            <img
              src={form.preview}
              alt="Campaign cover preview"
              style={{ width: '100%', maxWidth: '480px', borderRadius: '12px', marginTop: '0.5rem' }}
            />
          )}

          {status.error && <p style={{ color: 'crimson' }}>{status.error}</p>}
          {status.success && <p style={{ color: 'green' }}>{status.success}</p>}

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" type="submit" disabled={status.loading}>
              {status.loading ? 'Submitting...' : 'Submit campaign'}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => navigate('/#browse')}>
              View live campaigns
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default StartCampaignPage;
