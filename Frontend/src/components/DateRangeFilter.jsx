import { useState } from 'react';
import { format } from 'date-fns';

const DateRangeFilter = ({ onChange }) => {
  const [startDate, setStartDate] = useState('2012-01-01');
  const [endDate, setEndDate] = useState('2022-09-30');

  const handleApply = () => {
    onChange({ start: startDate, end: endDate });
  };

  return (
    <div className="date-range-filter">
      <h3>Filter by Date Range</h3>
      
      <div className="filter-row">
        <label>
          Start Date:
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </label>

        <label>
          End Date:
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </label>

        <button onClick={handleApply}>Apply Filter</button>
      </div>
    </div>
  );
};

export default DateRangeFilter;