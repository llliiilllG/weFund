import { Link } from 'react-router-dom';

const HomePage = () => (
  <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
    <section
      className="card"
      style={{
        background: 'linear-gradient(135deg, rgba(42, 36, 30, 0.03), rgba(240, 178, 76, 0.2))',
        textAlign: 'left'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '640px' }}>
        <p style={{ letterSpacing: '0.08em', fontWeight: 600, color: 'var(--color-accent)' }}>COLLECTIVE GROWTH</p>
        <h1 style={{ fontSize: '2.75rem', margin: 0 }}>Fuel meaningful change with curated giving</h1>
        <p style={{ fontSize: '1.1rem', color: 'rgba(42, 36, 30, 0.75)' }}>
          weFund blends the transparency of fundraising platforms with the ease of e-commerce. Discover verified campaigns,
          build a giving cart, and follow your collective impact.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/#browse" className="btn btn-primary">
            Explore campaigns
          </Link>
          <Link to="/my-donations" className="btn btn-secondary">
            View my donations
          </Link>
        </div>
      </div>
    </section>

    <section className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem' }}>
      {[
        { label: 'Total raised', value: '$2.4M', note: 'across community-driven causes' },
        { label: 'Active campaigns', value: '180+', note: 'curated and monitored' },
        { label: 'Returning donors', value: '72%', note: 'sustain campaigns monthly' }
      ].map((stat) => (
        <div key={stat.label} style={{ padding: '1rem' }}>
          <p style={{ color: 'var(--color-accent)', letterSpacing: '0.05em', fontWeight: 600 }}>{stat.label}</p>
          <h3 style={{ margin: '0.25rem 0', fontSize: '2rem' }}>{stat.value}</h3>
          <p style={{ margin: 0, color: 'rgba(42, 36, 30, 0.7)' }}>{stat.note}</p>
        </div>
      ))}
    </section>

    <section className="card">
      <h2>Why donors choose weFund</h2>
      <div className="grid">
        {[
          {
            title: 'Verified campaigns',
            detail: 'Every fundraiser is reviewed by our team so you can give with confidence.'
          },
          {
            title: 'Fast donations',
            detail: 'Give to any campaign in a couple of clicks.'
          },
          {
            title: 'Transparent reporting',
            detail: 'Track user vs platform donations, receipts, and exportable reports anytime.'
          },
          {
            title: 'Platform contributions',
            detail: 'See exactly how weFund reinvests into campaigns through platform donations.'
          }
        ].map((feature) => (
          <div key={feature.title} className="card" style={{ boxShadow: 'none', border: '1px solid rgba(211, 106, 44, 0.2)' }}>
            <h3>{feature.title}</h3>
            <p>{feature.detail}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="card" style={{ textAlign: 'center' }}>
      <h2>Ready to make an impact?</h2>
      <p>Join donors, nonprofits, and the weFund team in accelerating collective growth.</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <Link to="/register" className="btn btn-primary">
          Create donor profile
        </Link>
        <Link to="/my-donations" className="btn btn-secondary">
          View my donations
        </Link>
        <Link to="/start-campaign" className="btn btn-secondary">
          Start your campaign
        </Link>
        <Link
          to="/login"
          state={{ email: 'admin@wefund.test', password: 'admin123!' }}
          className="btn btn-secondary"
          style={{ background: 'rgba(42, 36, 30, 0.04)', border: '2px dashed rgba(211, 106, 44, 0.35)' }}
        >
          Sign in as admin
        </Link>
      </div>
    </section>
  </div>
);

export default HomePage;
