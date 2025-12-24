import { useEffect, useState } from 'react';
import { fetchMyDonations } from '../api/donations.js';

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
    const html = `<!DOCTYPE html><html><head><title>weFund receipt</title></head><body><h1>weFund Receipt</h1><p>Total donated: $${total.toFixed(
      2
    )}</p>${donations
      .map((donation) => `<p>${donation.campaign?.title || donation.campaign} — $${donation.amount} on ${new Date(
        donation.createdAt
      ).toLocaleDateString()}</p>`)
      .join('')}<p>Transaction count: ${donations.length}</p></body></html>`;
    const w = window.open('', '_blank');
    w.document.write(html);
    w.document.close();
    w.print();
  };

  return (
    <section className="card" style={{ marginTop: '1.5rem' }}>
      <h2>My donations</h2>
      <p>Total donated: ${total.toFixed(2)}</p>
      <button className="btn btn-secondary" onClick={handleReceipt} disabled={donations.length === 0}>
        Download receipt
      </button>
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
