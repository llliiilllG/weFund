import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead
} from '../api/notifications.js';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotifications = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await fetchNotifications();
      setNotifications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError('Unable to load notifications right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const unreadCount = notifications.filter((note) => note.status !== 'read').length;

  const handleMarkRead = async (notificationId) => {
    try {
      await markNotificationRead(notificationId);
      setNotifications((prev) =>
        prev.map((note) =>
          note._id === notificationId ? { ...note, status: 'read' } : note
        )
      );
    } catch (err) {
      console.error(err);
      setError('Unable to update notifications.');
    }
  };

  const handleMarkAll = async () => {
    try {
      await markAllNotificationsRead();
      setNotifications((prev) => prev.map((note) => ({ ...note, status: 'read' })));
    } catch (err) {
      console.error(err);
      setError('Unable to update notifications.');
    }
  };

  return (
    <div className="page-shell">
      <section className="page-section page-section--list">
        <div className="page-content">
          <div className="notification-header">
            <div>
              <p className="section-eyebrow">Notifications</p>
              <h1>Stay updated on your campaigns and donations.</h1>
              <p className="scroll-lede">
                We will let you know whenever your donations are verified or a campaign goes live.
              </p>
            </div>
            <div className="notification-actions">
              <button className="btn btn-secondary" type="button" onClick={handleMarkAll} disabled={!unreadCount}>
                Mark all read
              </button>
              <Link to="/#browse" className="btn btn-primary">
                Explore campaigns
              </Link>
            </div>
          </div>

          {error && <p className="admin-alert">{error}</p>}

          {loading && (
            <div className="ghost-tile">
              <h3>Loading notifications</h3>
              <p>Bringing in the latest updates.</p>
            </div>
          )}

          {!loading && notifications.length === 0 && (
            <div className="ghost-tile">
              <h3>No notifications yet</h3>
              <p>We will keep you posted as soon as something changes.</p>
            </div>
          )}

          <div className="notification-list">
            {notifications.map((note) => (
              <div
                key={note._id}
                className={`notification-card${note.status !== 'read' ? ' is-unread' : ''}`}
              >
                <div>
                  <p className="notification-title">{note.title}</p>
                  <p className="notification-message">{note.message}</p>
                  <span className="notification-meta">
                    {new Date(note.createdAt || Date.now()).toLocaleString()}
                  </span>
                </div>
                <div className="notification-actions">
                  {note.status !== 'read' ? (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      onClick={() => handleMarkRead(note._id)}
                    >
                      Mark read
                    </button>
                  ) : (
                    <span className="badge">Read</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotificationsPage;
