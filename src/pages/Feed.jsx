import { socialFeed } from '../data/mockData';
import './Feed.css';

export default function Feed() {
  return (
    <div className="page-enter page-content">
      <div className="container">
        <div className="page-header">
          <p className="section-label">07 //</p>
          <h1 className="section-title">
            the <span className="highlight">feed</span> — live from X
          </h1>
          <p className="page-desc">
            What campus tech Twitter is saying. Unfiltered. Real-time. No algorithmic nonsense.
          </p>
        </div>

        <div className="feed-layout">
          <div className="feed-main">
            {socialFeed.map((post, index) => (
              <div
                key={post.id}
                className="tweet-card"
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div className="tweet-header">
                  <div className="tweet-avatar">
                    <span className="avatar-letter">{post.handle[1].toUpperCase()}</span>
                  </div>
                  <div className="tweet-user-info">
                    <span className="tweet-handle">{post.handle}</span>
                    <span className="tweet-time">{post.time}</span>
                  </div>
                  <span className="tweet-platform">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </span>
                </div>

                <div className="tweet-content">
                  {post.content.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < post.content.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </div>

                <div className="tweet-footer">
                  <div className="tweet-stats">
                    <span className="tweet-stat">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                      {post.likes.toLocaleString()}
                    </span>
                    <span className="tweet-stat">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 1l4 4-4 4"/>
                        <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                        <path d="M7 23l-4-4 4-4"/>
                        <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                      </svg>
                      {post.retweets.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="feed-sidebar">
            <div className="feed-sidebar-card">
              <h3 className="sidebar-title">// TRENDING ON CAMPUS</h3>
              <ul className="trending-list">
                <li className="trending-item">
                  <span className="trending-tag">#DevStorm2026</span>
                  <span className="trending-count">2.4K posts</span>
                </li>
                <li className="trending-item">
                  <span className="trending-tag">#ICPC2026</span>
                  <span className="trending-count">1.1K posts</span>
                </li>
                <li className="trending-item">
                  <span className="trending-tag">#CampusWiFi</span>
                  <span className="trending-count">876 posts</span>
                </li>
                <li className="trending-item">
                  <span className="trending-tag">#NexusFest</span>
                  <span className="trending-count">654 posts</span>
                </li>
                <li className="trending-item">
                  <span className="trending-tag">#RustLang</span>
                  <span className="trending-count">432 posts</span>
                </li>
              </ul>
            </div>

            <div className="feed-sidebar-card">
              <h3 className="sidebar-title">// ACCOUNTS TO FOLLOW</h3>
              <ul className="follow-list">
                <li className="follow-item">
                  <div className="follow-avatar"><span>B</span></div>
                  <div className="follow-info">
                    <span className="follow-name">@byteclub_campus</span>
                    <span className="follow-type">Coding Club</span>
                  </div>
                </li>
                <li className="follow-item">
                  <div className="follow-avatar"><span>C</span></div>
                  <div className="follow-info">
                    <span className="follow-name">@cybercell_sec</span>
                    <span className="follow-type">Security Club</span>
                  </div>
                </li>
                <li className="follow-item">
                  <div className="follow-avatar"><span>A</span></div>
                  <div className="follow-info">
                    <span className="follow-name">@aiml_guild</span>
                    <span className="follow-type">AI/ML Club</span>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
