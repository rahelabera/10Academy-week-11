import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { format } from 'date-fns';

const PriceChart = ({ prices, events, changePoint }) => {
  // Prepare chart data
  const chartData = prices.map(item => ({
    date: item.Date,
    price: Number(item.Price),
  }));

  // Convert events to chart-friendly format
  const eventMarkers = events
    .filter(e => e.Date)
    .map(e => ({
      date: e.Date,
      label: e.Event_Description.split(' ').slice(0, 3).join(' '), // short label
    }));

  return (
    <div style={{ width: '100%', height: 500 }}>
      <ResponsiveContainer>
        <LineChart
          data={chartData}
          margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickFormatter={(date) => format(new Date(date), 'MMM yyyy')}
            angle={-45}
            textAnchor="end"
            height={70}
          />
          <YAxis domain={['auto', 'auto']} />
          <Tooltip
            labelFormatter={(date) => format(new Date(date), 'dd MMM yyyy')}
          />
          <Legend />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
            name="Brent Price (USD)"
          />

          {/* Change point vertical line */}
          {changePoint?.most_likely_change_date && (
            <ReferenceLine
              x={changePoint.most_likely_change_date}
              stroke="red"
              strokeWidth={2}
              strokeDasharray="3 3"
              label={{
                value: 'Change Point',
                position: 'top',
                fill: 'red',
              }}
            />
          )}

          {/* Event markers */}
          {eventMarkers.map((ev, idx) => (
            <ReferenceLine
              key={idx}
              x={ev.date}
              stroke="#82ca9d"
              strokeWidth={1.5}
              strokeDasharray="5 5"
              label={{
                value: ev.label,
                position: 'insideTop',
                fill: '#82ca9d',
                angle: -45,
                offset: 10,
              }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceChart;