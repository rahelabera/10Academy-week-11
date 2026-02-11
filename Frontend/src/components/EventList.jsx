const EventList = ({ events }) => {
  return (
    <div className="event-list">
      <ul>
        {events.map((event, index) => (
          <li key={index}>
            <strong>{event.Date}</strong> — {event.Event_Description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EventList;