const ChangePointInfo = ({ changePoint }) => {
  if (!changePoint) {
    return (
      <div className="change-point-info">
        <p><em>No change point detected yet (run the model first)</em></p>
      </div>
    );
  }

  const before = changePoint.mean_before?.toFixed(5) || '—';
  const after = changePoint.mean_after?.toFixed(5) || '—';
  const date = changePoint.most_likely_change_date || '—';

  return (
    <div className="change-point-info">
      <h3>Detected Change Point</h3>
      <table>
        <tbody>
          <tr>
            <td>Date:</td>
            <td><strong>{date}</strong></td>
          </tr>
          <tr>
            <td>Mean log-return before:</td>
            <td><strong>{before}</strong></td>
          </tr>
          <tr>
            <td>Mean log-return after:</td>
            <td><strong>{after}</strong></td>
          </tr>
          <tr>
            <td>Change direction:</td>
            <td>
              <strong style={{ color: after > before ? 'green' : 'red' }}>
                {after > before ? '↑ Increase' : '↓ Decrease'}
              </strong>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ChangePointInfo;