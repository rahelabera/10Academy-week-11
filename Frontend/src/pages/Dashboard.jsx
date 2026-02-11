import { useState, useEffect } from 'react';
import { getPrices, getEvents, getChangePoints } from '../services/api';
import PriceChart from '../components/PriceChart';
import EventList from '../components/EventList';
import LoadingSpinner from '../components/LoadingSpinner';

export function Dashboard() {
  const [prices, setPrices] = useState([]);
  const [events, setEvents] = useState([]);
  const [changePoint, setChangePoint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [priceData, eventData, cpData] = await Promise.all([
          getPrices(),
          getEvents(),
          getChangePoints(),
        ]);

        setPrices(priceData);
        setEvents(eventData);
        setChangePoint(cpData);
      } catch (err) {
        console.error(err);
        setError('Failed to load data. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="dashboard">
      <div className="chart-section">
        <h2>Brent Oil Price with Change Points & Events</h2>
        <PriceChart
          prices={prices}
          events={events}
          changePoint={changePoint}
        />
      </div>

      <div className="events-section">
        <h2>Key Events</h2>
        <EventList events={events} />
      </div>

      {changePoint && (
        <div className="summary-section">
          <h3>Detected Change Point</h3>
          <p>
            Most likely change date: <strong>{changePoint.most_likely_change_date}</strong>
          </p>
          <p>
            Mean log-return before: <strong>{changePoint.mean_before.toFixed(4)}</strong>
          </p>
          <p>
            Mean log-return after: <strong>{changePoint.mean_after.toFixed(4)}</strong>
          </p>
        </div>
      )}
    </div>
  );
}