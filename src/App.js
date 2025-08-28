import React, { useState } from 'react';
import TeamMember from './components/TeamMember';
import TeamLead from './components/TeamLead';
import TeamManagement from './components/TeamManagement';
import './App.css';

// Sample team data - you can replace this with your actual team information
const initialTeamData = {
  teamLead: {
    name: "Sarah Johnson",
    role: "Team Lead",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    bio: "Sarah is a passionate leader with 8+ years of experience in software development. She specializes in agile methodologies and team building. When not coding, she enjoys hiking and mentoring junior developers.",
    email: "sarah.johnson@company.com",
    linkedin: "https://linkedin.com/in/sarahjohnson"
  },
  teamMembers: [
    {
      name: "Alex Chen",
      role: "Senior Developer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      bio: "Alex is a full-stack developer with expertise in React, Node.js, and cloud technologies. He loves solving complex problems and contributing to open-source projects.",
      email: "alex.chen@company.com",
      linkedin: "https://linkedin.com/in/alexchen"
    },
    {
      name: "Maria Rodriguez",
      role: "UX Designer",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      bio: "Maria creates beautiful and intuitive user experiences. With a background in psychology and design, she ensures our products are both functional and delightful to use.",
      email: "maria.rodriguez@company.com",
      linkedin: "https://linkedin.com/in/mariarodriguez"
    },
    {
      name: "David Kim",
      role: "DevOps Engineer",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      bio: "David keeps our infrastructure running smoothly. He's passionate about automation, monitoring, and ensuring our applications are always available and performant.",
      email: "david.kim@company.com",
      linkedin: "https://linkedin.com/in/davidkim"
    },
    {
      name: "Emily Watson",
      role: "QA Engineer",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
      bio: "Emily ensures our products meet the highest quality standards. She's detail-oriented and loves finding bugs before they reach our users.",
      email: "emily.watson@company.com",
      linkedin: "https://linkedin.com/in/emilywatson"
    }
  ]
};

function App() {
  const [teamData, setTeamData] = useState(initialTeamData);
  const [currentPage, setCurrentPage] = useState('display'); // 'display' or 'manage'

  const handleUpdateTeam = (newTeamData) => {
    setTeamData(newTeamData);
  };

  const renderTeamDisplay = () => (
    <div className="container">
      <header className="team-header">
        <h1>Meet Our Team</h1>
        <p>We're passionate about creating amazing experiences together</p>
        <button 
          className="nav-button manage-button"
          onClick={() => setCurrentPage('manage')}
        >
          🛠️ Manage Team
        </button>
      </header>

      <div className="team-grid">
        <div className="team-lead-section">
          <h2 className="section-title">Team Lead</h2>
          <TeamLead {...teamData.teamLead} />
        </div>

        <div className="team-members-section">
          <h2 className="section-title">Team Members</h2>
          <div className="members-grid">
            {teamData.teamMembers.map((member, index) => (
              <TeamMember key={index} {...member} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderTeamManagement = () => (
    <div className="container">
      <header className="team-header">
        <h1>Team Management</h1>
        <p>Add, edit, and manage your team members</p>
        <button 
          className="nav-button view-button"
          onClick={() => setCurrentPage('display')}
        >
          👥 View Team
        </button>
      </header>

      <TeamManagement 
        teamData={teamData} 
        onUpdateTeam={handleUpdateTeam} 
      />
    </div>
  );

  return (
    <div className="App">
      {currentPage === 'display' ? renderTeamDisplay() : renderTeamManagement()}
    </div>
  );
}

export default App;
