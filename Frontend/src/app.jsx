import { Dashboard } from './pages/Dashboard';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Brent Oil Price Analysis Dashboard</h1>
        <p>Change Point Detection & Event Impact (10 Academy Week 11)</p>
      </header>

      <main>
        <Dashboard />
      </main>

      <footer>
        <p>Built with PyMC • Flask • React • Recharts</p>
      </footer>
    </div>
  );
}

export default App;