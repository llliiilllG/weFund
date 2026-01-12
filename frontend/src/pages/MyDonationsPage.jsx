import { useEffect, useState } from 'react';
import { fetchMyDonations } from '../api/donations.js';
import logo from '../assets/wefund-logo.png';

const MyDonationsPage = () => {
  const [donations, setDonations] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await fetchMyDonations();
        const list = data.donations || [];
        setDonations(list);
        setTotal(list.reduce((sum, donation) => sum + Number(donation.amount || 0), 0));
      } catch (error) {
        console.error(error);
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
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <h2>My donations</h2>
      <p>Total donated: {formatMoney(total)}</p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" onClick={handleReceipt} disabled={donations.length === 0}>
          Download receipt
        </button>
      </div>
      <div
        style={{
          marginTop: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem'
        }}
      >
        <div className="card" style={{ boxShadow: 'none', border: '1px solid rgba(63,45,31,0.12)' }}>
          <p style={{ margin: 0, color: 'rgba(63,45,31,0.6)' }}>Average donation</p>
          <h3 style={{ margin: '0.5rem 0' }}>{formatMoney(avgDonation)}</h3>
        </div>
        <div className="card" style={{ boxShadow: 'none', border: '1px solid rgba(63,45,31,0.12)' }}>
          <p style={{ margin: 0, color: 'rgba(63,45,31,0.6)' }}>Latest donation</p>
          <h3 style={{ margin: '0.5rem 0' }}>
            {lastDonation ? formatMoney(lastDonation.amount) : '$0.00'}
          </h3>
          <p style={{ margin: 0, color: 'rgba(63,45,31,0.6)' }}>
            {lastDonation
              ? new Date(lastDonation.createdAt || lastDonation.donatedAt || Date.now()).toLocaleDateString()
              : 'No donations yet'}
          </p>
        </div>
        <div className="card" style={{ boxShadow: 'none', border: '1px solid rgba(63,45,31,0.12)' }}>
          <p style={{ margin: 0, color: 'rgba(63,45,31,0.6)' }}>Top campaign</p>
          <h3 style={{ margin: '0.5rem 0' }}>{topCampaignEntry ? topCampaignEntry[0] : '—'}</h3>
          <p style={{ margin: 0, color: 'rgba(63,45,31,0.6)' }}>
            {topCampaignEntry ? formatMoney(topCampaignEntry[1]) : '$0.00'}
          </p>
        </div>
      </div>
      <div className="card" style={{ marginTop: '1.5rem', boxShadow: 'none', border: '1px solid rgba(63,45,31,0.12)' }}>
        <h3 style={{ marginTop: 0 }}>Quick links</h3>
        {recentCampaigns.length > 0 ? (
          <p style={{ margin: 0 }}>
            Recently supported: {recentCampaigns.join(' • ')}
          </p>
        ) : (
          <p style={{ margin: 0 }}>Donate to a campaign to see quick links here.</p>
        )}
        <p style={{ marginTop: '0.75rem', color: 'rgba(63,45,31,0.6)' }}>
          Keep this page for your records. Receipts are updated whenever you donate.
        </p>
      </div>
      {donations.length > 0 ? (
        <table className="table" style={{ marginTop: '1rem' }}>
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
      ) : (
        <p>No donations yet.</p>
      )}
    </section>
  );
};

export default MyDonationsPage;
