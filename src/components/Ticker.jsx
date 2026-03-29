import './Ticker.css';
import { tickerItems } from '../data/mockData';

export default function Ticker() {
  const items = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="ticker" id="ticker-bar">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-bullet">●</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
