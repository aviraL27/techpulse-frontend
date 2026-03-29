import { useEffect, useState } from 'react';
import { techNews } from '../data/mockData';
import TerminalWindow from '../components/TerminalWindow';
import { CampusPulseContent } from './CampusPulse';
import './News.css';

export default function News() {
  const [view, setView] = useState('tech');

  useEffect(() => {
    const saved = window.localStorage.getItem('techpulse_news_view');
    if (saved === 'tech' || saved === 'campus') setView(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('techpulse_news_view', view);
  }, [view]);

  return (
    <div className="page-enter page-content">
      <div className="container">
        <div className="page-header">
          <p className="section-label">01 //</p>
          <h1 className="section-title">
            {view === 'tech' ? (
              <>
                what's <span className="highlight">breaking</span> in tech
              </>
            ) : (
              <>
                campus <span className="highlight">pulse</span> — newsletter
              </>
            )}
          </h1>
          <p className="page-desc">
            {view === 'tech'
              ? 'Real-time feed from across the tech world. No algorithms, no bias — just signal.'
              : 'College updates, recent events, notices, and wins — curated monthly, delivered clean.'}
          </p>
        </div>

        <div className="news-view-toggle">
          <div className="news-toggle" role="tablist" aria-label="News page view">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'tech'}
              className={`news-toggle-btn ${view === 'tech' ? 'active' : ''}`}
              onClick={() => setView('tech')}
            >
              // TECH NEWS
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'campus'}
              className={`news-toggle-btn ${view === 'campus' ? 'active' : ''}`}
              onClick={() => setView('campus')}
            >
              // CAMPUS PULSE
            </button>
          </div>
        </div>

        {view === 'tech' ? (
          <>
            {/* Live Terminal */}
            <TerminalWindow title="news-scraper@feed:~$" className="news-terminal">
              <div className="terminal-line">
                <span className="prompt">$ curl -s api.techpulse.dev/news | jq '.latest[:6]'</span>
              </div>
              <div className="terminal-line">
                <span className="output dim">Fetching latest articles...</span>
              </div>
              <div className="terminal-line">
                <span className="output green">✓ {techNews.length} articles loaded from 6 sources</span>
              </div>
              <div className="terminal-line">
                <span className="prompt">$ </span>
                <span className="terminal-cursor" />
              </div>
            </TerminalWindow>

            {/* News Grid */}
            <div className="news-grid">
              {techNews.map((news, index) => (
                <article key={news.id} className="card news-card-full" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="news-full-header">
                    <div className="news-full-tags">
                      <span className={`tag tag--${news.tag === 'BREAKING' || news.tag === 'CRITICAL' ? 'red' : news.tag === 'TRENDING' ? 'yellow' : 'green'}`}>
                        {news.tag}
                      </span>
                      <span className="tag tag--dim">{news.category}</span>
                    </div>
                    <span className="news-id">NS_{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="news-full-title">{news.title}</h2>
                  <p className="news-full-desc">{news.description}</p>
                  <div className="news-full-footer">
                    <div className="news-source-info">
                      <span className="news-source-name">{news.source}</span>
                      <span className="news-dot">●</span>
                      <span className="news-timestamp">{news.time}</span>
                    </div>
                    <a href={news.url} className="news-read-more">READ →</a>
                  </div>
                </article>
              ))}
            </div>
          </>
        ) : (
          <CampusPulseContent />
        )}
      </div>
    </div>
  );
}
