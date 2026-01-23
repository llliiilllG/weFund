import { useEffect, useState } from 'react';
import { fetchMyDonations } from '../api/donations.js';
import logo from '../assets/wefund-logo.png';

const MyDonationsPage = () => {
  const [donations, setDonations] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchMyDonations();
        const list = data.donations || [];
        setDonations(list);
        setTotal(list.reduce((sum, donation) => sum + Number(donation.amount || 0), 0));
        setError('');
      } catch (error) {
        console.error(error);
        setError('Unable to load donations right now.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleReceipt = () => {
    const receiptDate = new Date();
    const receiptDateLabel = receiptDate.toLocaleDateString();
    const receiptTimeLabel = receiptDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const receiptId = `WF-${Date.now().toString(36).toUpperCase()}`;
    const rows = donations
      .map((donation) => {
        const title = donation.campaign?.title || donation.campaign || 'Campaign';
        const amount = Number(donation.amount || 0).toFixed(2);
        return `<tr><td>${title}</td><td class="right">$${amount}</td></tr>`;
      })
      .join('');

    const html = `<!DOCTYPE html>
<html>
  <head>
    <title>weFund receipt</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 24px; font-family: "Courier New", Courier, monospace; color: #111827; }
      .receipt { max-width: 420px; margin: 0 auto; border: 1px solid #e5e7eb; padding: 20px 18px; }
      .center { text-align: center; }
      .logo { height: 36px; margin-bottom: 8px; }
      .title { font-size: 18px; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 6px; }
      .muted { color: #6b7280; font-size: 11px; }
      .rule { border-top: 1px dashed #9ca3af; margin: 12px 0; }
      .meta { font-size: 12px; display: grid; gap: 4px; }
      .meta-row { display: flex; justify-content: space-between; }
      table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
      th, td { padding: 6px 0; }
      th { text-align: left; text-transform: uppercase; letter-spacing: 0.08em; font-size: 10px; }
      td.right, th.right { text-align: right; }
      .totals { font-size: 12px; display: grid; gap: 6px; }
      .total-row { display: flex; justify-content: space-between; }
      .grand { font-weight: 700; font-size: 14px; }
      .footer { margin-top: 12px; font-size: 10px; text-align: center; color: #6b7280; }
    </style>
  </head>
  <body>
    <section class="receipt">
      <div class="center">
        <img class="logo" src="${logo}" alt="weFund logo" />
        <div class="title">Receipt</div>
        <div class="muted">weFund Community Giving</div>
      </div>
      <div class="rule"></div>
      <div class="meta">
        <div class="meta-row"><span>Receipt #</span><span>${receiptId}</span></div>
        <div class="meta-row"><span>Date</span><span>${receiptDateLabel}</span></div>
        <div class="meta-row"><span>Time</span><span>${receiptTimeLabel}</span></div>
      </div>
      <div class="rule"></div>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th class="right">Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
      <div class="rule"></div>
      <div class="totals">
        <div class="total-row"><span>Items</span><span>${donations.length}</span></div>
        <div class="total-row"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
        <div class="total-row grand"><span>Total</span><span>$${total.toFixed(2)}</span></div>
      </div>
      <div class="rule"></div>
      <div class="footer">Thank you for your generosity. This receipt is auto-generated.</div>
    </section>
  </body>
</html>`;
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    w.print();
  };

  const formatMoney = (value) => `$${Number(value || 0).toFixed(2)}`;
  const lastDonation = donations.reduce((latest, donation) => {
    if (!latest) return donation;
    const latestTime = new Date(latest.createdAt || latest.donatedAt || 0).getTime();
    const currentTime = new Date(donation.createdAt || donation.donatedAt || 0).getTime();
    return currentTime > latestTime ? donation : latest;
  }, null);
  const avgDonation = donations.length ? total / donations.length : 0;
  const topCampaign = donations.reduce(
    (acc, donation) => {
      const title = donation.campaign?.title || donation.campaign || 'Campaign';
      const amount = Number(donation.amount || 0);
      acc[title] = (acc[title] || 0) + amount;
      return acc;
    },
    {}
  );
  const topCampaignEntry = Object.entries(topCampaign).sort((a, b) => b[1] - a[1])[0];
  const recentCampaigns = Array.from(
    new Map(
      donations.map((donation) => [
        donation.campaign?._id || donation.campaign?.title || donation.campaign || 'Campaign',
        donation.campaign?.title || donation.campaign || 'Campaign'
      ])
    ).values()
  ).slice(0, 3);

  return (
    <div className="page-shell">
      <section className="page-section page-section--list page-section--scrollable">
        <div className="page-content page-scroll">
          <div>
            <p className="section-eyebrow">My donations</p>
            <h1>Your giving history at a glance.</h1>
            <p className="scroll-lede">Keep this page for your records. Receipts update whenever you donate.</p>
            {error && <p style={{ color: 'crimson' }}>{error}</p>}
            <div className="scroll-actions">
              <button className="btn btn-primary" onClick={handleReceipt} disabled={donations.length === 0}>
                Download receipt
              </button>
              <span style={{ color: 'rgba(42, 36, 30, 0.6)' }}>{donations.length} receipt(s)</span>
            </div>
          </div>
          <div className="stat-grid">
            {[
              { label: 'Total donated', value: formatMoney(total) },
              { label: 'Total receipts', value: `${donations.length}` },
              { label: 'Average donation', value: formatMoney(avgDonation) }
            ].map((stat) => (
              <div key={stat.label} className="stat-tile">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
          <div className="feature-stack">
            <div className="feature-row">
              <span>•</span>
              <p>Latest donation: {lastDonation ? formatMoney(lastDonation.amount) : '$0.00'}</p>
            </div>
            <div className="feature-row">
              <span>•</span>
              <p>Top campaign: {topCampaignEntry ? topCampaignEntry[0] : '—'}</p>
            </div>
            <div className="feature-row">
              <span>•</span>
              <p>Recently supported: {recentCampaigns.length ? recentCampaigns.join(' • ') : '—'}</p>
            </div>
          </div>
          {loading && (
            <div className="ghost-tile">
              <h3>Loading donations</h3>
              <p>Fetching your giving history.</p>
            </div>
          )}
          {!loading && donations.length === 0 && (
            <div className="ghost-tile">
              <h3>No donations yet</h3>
              <p>Support a campaign to see your receipts here.</p>
            </div>
          )}
          {donations.length > 0 && (
            <div className="donation-table-wrap">
              <table className="table donation-table">
                <thead>
                  <tr>
                    <th>Campaign</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation._id}>
                      <td>{donation.campaign?.title || 'Campaign'}</td>
                      <td>${Number(donation.amount).toFixed(2)}</td>
                      <td>{new Date(donation.createdAt || donation.donatedAt || Date.now()).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MyDonationsPage;
