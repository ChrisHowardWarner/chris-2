import React from 'react';
import './TeamLead.css';

const TeamLead = ({ name, role, image, bio, email, linkedin }) => {
  return (
    <div className="team-lead-card">
      <div className="lead-content">
        <div className="lead-image-container">
          <img 
            src={image} 
            alt={name} 
            className="lead-image"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400/667eea/ffffff?text=' + name.charAt(0);
            }}
          />
          <div className="lead-badge">👑 Team Lead</div>
        </div>
        <div className="lead-info">
          <h2 className="lead-name">{name}</h2>
          <p className="lead-role">{role}</p>
          <p className="lead-bio">{bio}</p>
          <div className="lead-contact">
            <a href={`mailto:${email}`} className="contact-link email">
              <span>📧</span> Email
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-link linkedin">
              <span>💼</span> LinkedIn
            </a><a href={Instagram} target="_blank" rel="noopener noreferrer" className="contact-link linkedin">
              <span>💼</span> Instagram
            </a><a href={Facebook} target="_blank" rel="noopener noreferrer" className="contact-link linkedin">
              <span>💼</span> Facebook
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamLead;
