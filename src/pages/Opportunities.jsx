import { opportunities } from '../data/mockData';
import './Opportunities.css';

export default function Opportunities() {
  return (
    <div className="page-enter page-content">
      <div className="container">
        <div className="page-header">
          <p className="section-label">04 //</p>
          <h1 className="section-title">
            opportunities. <span className="highlight">grab them.</span>
          </h1>
          <p className="page-desc">
            Internships, full-time roles, freelance gigs — curated for builders who ship.
          </p>
        </div>

        <div className="opp-header-row">
          <span className="opp-col-header">ID</span>
          <span className="opp-col-header">ROLE</span>
          <span className="opp-col-header">COMPANY</span>
          <span className="opp-col-header">COMPENSATION</span>
          <span className="opp-col-header">DEADLINE</span>
          <span className="opp-col-header">TYPE</span>
        </div>

        <div className="opp-list">
          {opportunities.map((opp, index) => (
            <div
              key={opp.id}
              className="opp-row"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="opp-id">{opp.id}</span>
              <div className="opp-role-info">
                <h3 className="opp-role">{opp.role}</h3>
                <div className="opp-tags">
                  {opp.tags.map(tag => (
                    <span key={tag} className="opp-tag">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="opp-company">
                <span className="opp-company-name">{opp.company}</span>
                <span className="opp-location">{opp.location}</span>
              </div>
              <span className="opp-stipend">{opp.stipend}</span>
              <span className="opp-deadline">{opp.deadline}</span>
              <div className="opp-type-col">
                <span className={`tag tag--${opp.type === 'INTERNSHIP' ? 'green' : opp.type === 'FULL-TIME' ? 'blue' : 'purple'}`}>
                  {opp.type}
                </span>
                <span className={`tag tag--${opp.mode === 'REMOTE' ? 'yellow' : opp.mode === 'HYBRID' ? 'purple' : 'dim'}`}>
                  {opp.mode}
                </span>
              </div>
              <a href={opp.applyUrl} className="opp-apply">APPLY →</a>
            </div>
          ))}
        </div>

        {/* Mobile cards - alternate view */}
        <div className="opp-cards-mobile">
          {opportunities.map((opp, index) => (
            <div key={opp.id} className="card opp-card-mobile" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="opp-card-header">
                <span className="opp-id">{opp.id}</span>
                <div className="opp-card-tags">
                  <span className={`tag tag--${opp.type === 'INTERNSHIP' ? 'green' : opp.type === 'FULL-TIME' ? 'blue' : 'purple'}`}>
                    {opp.type}
                  </span>
                  <span className={`tag tag--${opp.mode === 'REMOTE' ? 'yellow' : 'dim'}`}>
                    {opp.mode}
                  </span>
                </div>
              </div>
              <h3 className="opp-card-role">{opp.role}</h3>
              <p className="opp-card-company">{opp.company} — {opp.location}</p>
              <div className="opp-card-meta">
                <span className="opp-card-stipend">{opp.stipend}</span>
                <span className="opp-card-deadline">Due: {opp.deadline}</span>
              </div>
              <div className="opp-card-skills">
                {opp.tags.map(tag => (
                  <span key={tag} className="opp-tag">{tag}</span>
                ))}
              </div>
              <a href={opp.applyUrl} className="btn btn--green opp-card-apply">
                <span>// APPLY</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
