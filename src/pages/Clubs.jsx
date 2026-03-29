import { clubs } from '../data/mockData';
import './Clubs.css';

export default function Clubs() {
  return (
    <div className="page-enter page-content">
      <div className="container">
        <div className="page-header">
          <p className="section-label">06 //</p>
          <h1 className="section-title">
            club <span className="highlight">dispatch</span> — what's cooking
          </h1>
          <p className="page-desc">
            The engine room of campus tech. Clubs building, breaking, and shipping — every single week.
          </p>
        </div>

        <div className="clubs-grid">
          {clubs.map((club, index) => (
            <div
              key={club.id}
              className="card club-card"
              style={{ animationDelay: `${index * 0.12}s` }}
            >
              <div className="club-card-header">
                <span className={`tag tag--${
                  club.type === 'CODING' ? 'green' :
                  club.type === 'SECURITY' ? 'red' :
                  club.type === 'AI/ML' ? 'purple' :
                  club.type === 'DESIGN' ? 'yellow' :
                  'blue'
                }`}>
                  {club.type}
                </span>
                <span className="club-members">{club.members} members</span>
              </div>

              <h2 className="club-name">{club.name}</h2>
              <p className="club-tagline">{club.tagline}</p>
              <p className="club-description">{club.description}</p>

              <div className="club-activity">
                <h4 className="club-activity-title">// RECENT ACTIVITY</h4>
                <ul className="club-activity-list">
                  {club.recentActivity.map((activity, i) => (
                    <li key={i} className="club-activity-item">
                      <span className="activity-bullet">→</span>
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="club-socials">
                {Object.entries(club.socials).map(([platform, url]) => (
                  <a key={platform} href={url} className="club-social-link">
                    {platform.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
