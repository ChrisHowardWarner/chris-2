import React from 'react';
import './TeamMember.css';

const TeamMember = ({ name, role, image, bio, email, linkedin }) => {
  return (
    <div className="team-member-card">
      <div className="member-image-container">
        <img 
          src={image} 
          alt={name} 
          className="member-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x300/667eea/ffffff?text=' + name.charAt(0);
          }}
        />
      </div>
      <div className="member-info">
        <h3 className="member-name">{name}</h3>
        <p className="member-role">{role}</p>
        <p className="member-bio">{bio}</p>
        <div className="member-contact">
          <a href={`mailto:${email}`} className="contact-link email">
            <span>📧</span> Email
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="contact-link linkedin">
            <span>💼</span> LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default TeamMember;
