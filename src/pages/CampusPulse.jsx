import { useMemo, useState } from 'react';
import { campusPulse } from '../data/mockData';
import Fests from './Fests';
import './CampusPulse.css';

export function CampusPulseContent({ defaultTab = 'newsletter' } = {}) {
  const [tab, setTab] = useState(defaultTab);

  const sortedPulse = useMemo(() => {
    const priorityScore = (p) => (p === 'high' ? 3 : p === 'medium' ? 2 : 1);
    return [...campusPulse].sort((a, b) => priorityScore(b.priority) - priorityScore(a.priority));
  }, []);

  return (
    <>
      <div className="cp-toggle-row">
        <div className="cp-toggle" role="tablist" aria-label="Campus Pulse sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'newsletter'}
            className={`cp-toggle-btn ${tab === 'newsletter' ? 'active' : ''}`}
            onClick={() => setTab('newsletter')}
          >
            // NEWSLETTER
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'fests'}
            className={`cp-toggle-btn ${tab === 'fests' ? 'active' : ''}`}
            onClick={() => setTab('fests')}
          >
            // FESTS
          </button>
        </div>

        <div className="cp-hint">
          <span className="pulse-dot" />
          <span className="cp-hint-text">monthly newsletter + campus highlights</span>
        </div>
      </div>

      {tab === 'newsletter' ? (
        <div className="cp-feed">
          {sortedPulse.map((item) => (
            <div key={item.id} className="cp-item">
              <div className="cp-time">{item.time}</div>
              <div className="cp-content">
                <div className="cp-header">
                  <span
                    className={`tag tag--${
                      item.priority === 'high' ? 'red' : item.priority === 'medium' ? 'yellow' : 'dim'
                    }`}
                  >
                    {item.type}
                  </span>
                </div>
                <h3 className="cp-title">{item.title}</h3>
                <p className="cp-detail">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="cp-fests">
          <Fests embedded showHeader={false} />
        </div>
      )}
    </>
  );
}

export default function CampusPulse() {
  return (
    <div className="page-enter page-content">
      <div className="container">
        <div className="page-header">
          <p className="section-label">02 //</p>
          <h1 className="section-title">
            campus <span className="highlight">pulse</span> — monthly newsletter
          </h1>
          <p className="page-desc">
            College updates, recent events, notices, wins, and what’s next — curated so you don’t miss the real stuff happening on campus.
          </p>
        </div>

        <CampusPulseContent />
      </div>
    </div>
  );
}

