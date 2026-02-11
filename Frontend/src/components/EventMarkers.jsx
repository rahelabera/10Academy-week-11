import { format } from 'date-fns';

const EventMarkers = ({ events }) => {
  // Simple color cycling for different events
  const colors = ['#82ca9d', '#ffc658', '#ff7300', '#a4de6c', '#d0ed57'];

  return (
    <div className="event-markers">
      <h3>Key Events (shown on chart)</h3>
      <ul className="event-legend">
        {events.map((event, index) => (
          <li key={index} style={{ '--event-color': colors[index % colors.length] }}>
            <span className="color-box" style={{ backgroundColor: colors[index % colors.length] }}></span>
            <strong>{event.Date}</strong> — {event.Event_Description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventMarkers;