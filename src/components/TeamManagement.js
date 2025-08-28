import React, { useState } from 'react';
import './TeamManagement.css';

const TeamManagement = ({ teamData, onUpdateTeam }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isEditingLead, setIsEditingLead] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    image: '',
    bio: '',
    email: '',
    linkedin: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isEditingLead) {
      // Editing team lead
      onUpdateTeam({ ...teamData, teamLead: { ...formData } });
      setIsEditingLead(false);
    } else if (editingIndex !== null) {
      // Editing existing member
      const updatedMembers = [...teamData.teamMembers];
      updatedMembers[editingIndex] = { ...formData };
      onUpdateTeam({ ...teamData, teamMembers: updatedMembers });
      setEditingIndex(null);
    } else {
      // Adding new member
      const newMember = { ...formData };
      const updatedMembers = [...teamData.teamMembers, newMember];
      onUpdateTeam({ ...teamData, teamMembers: updatedMembers });
    }
    
    // Reset form
    setFormData({
      name: '',
      role: '',
      image: '',
      bio: '',
      email: '',
      linkedin: ''
    });
    setIsAdding(false);
  };

  const handleEditLead = () => {
    setFormData(teamData.teamLead);
    setIsEditingLead(true);
  };

  const handleEdit = (index) => {
    const member = teamData.teamMembers[index];
    setFormData(member);
    setEditingIndex(index);
    setIsAdding(true);
  };

  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this team member?')) {
      const updatedMembers = teamData.teamMembers.filter((_, i) => i !== index);
      onUpdateTeam({ ...teamData, teamMembers: updatedMembers });
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      role: '',
      image: '',
      bio: '',
      email: '',
      linkedin: ''
    });
    setEditingIndex(null);
    setIsAdding(false);
    setIsEditingLead(false);
  };

  const getFormTitle = () => {
    if (isEditingLead) return 'Edit Team Lead';
    if (editingIndex !== null) return 'Edit Team Member';
    return 'Add New Team Member';
  };

  const getSubmitButtonText = () => {
    if (isEditingLead) return 'Update Team Lead';
    if (editingIndex !== null) return 'Update Member';
    return 'Add Member';
  };

  return (
    <div className="team-management">
      <div className="management-header">
        <h2>Team Management</h2>
        <button 
          className="add-button"
          onClick={() => setIsAdding(true)}
          disabled={isAdding || isEditingLead}
        >
          + Add Team Member
        </button>
      </div>

      {/* Team Lead Section */}
      <div className="team-lead-management">
        <h3>Team Lead</h3>
        <div className="lead-card">
          <div className="lead-avatar">
            <img 
              src={teamData.teamLead.image || `https://via.placeholder.com/100x100/20B2AA/ffffff?text=${teamData.teamLead.name.charAt(0)}`}
              alt={teamData.teamLead.name}
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/100x100/20B2AA/ffffff?text=${teamData.teamLead.name.charAt(0)}`;
              }}
            />
            <div className="lead-badge">👑 Team Lead</div>
          </div>
          <div className="lead-details">
            <h4>{teamData.teamLead.name}</h4>
            <p className="lead-role">{teamData.teamLead.role}</p>
            <p className="lead-email">{teamData.teamLead.email}</p>
            <p className="lead-bio">{teamData.teamLead.bio}</p>
          </div>
          <div className="lead-actions">
            <button 
              className="edit-button"
              onClick={handleEditLead}
              disabled={isAdding || isEditingLead}
            >
              ✏️ Edit Team Lead
            </button>
          </div>
        </div>
      </div>

      {/* Form Overlay */}
      {(isAdding || isEditingLead) && (
        <div className="form-overlay">
          <div className="form-container">
            <h3>{getFormTitle()}</h3>
            <form onSubmit={handleSubmit} className="member-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="role">Role *</label>
                <input
                  type="text"
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="image">Image URL</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bio">Bio *</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleInputChange}
                  required
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="linkedin">LinkedIn URL</label>
                <input
                  type="url"
                  id="linkedin"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="save-button">
                  {getSubmitButtonText()}
                </button>
                <button type="button" className="cancel-button" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Team Members Section */}
      <div className="members-list">
        <h3>Team Members ({teamData.teamMembers.length})</h3>
        <div className="members-grid">
          {teamData.teamMembers.map((member, index) => (
            <div key={index} className="member-card">
              <div className="member-avatar">
                <img 
                  src={member.image || `https://via.placeholder.com/80x80/20B2AA/ffffff?text=${member.name.charAt(0)}`}
                  alt={member.name}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/80x80/20B2AA/ffffff?text=${member.name.charAt(0)}`;
                  }}
                />
              </div>
              <div className="member-details">
                <h4>{member.name}</h4>
                <p className="member-role">{member.role}</p>
                <p className="member-email">{member.email}</p>
              </div>
              <div className="member-actions">
                <button 
                  className="edit-button"
                  onClick={() => handleEdit(index)}
                  disabled={isAdding || isEditingLead}
                >
                  ✏️ Edit
                </button>
                <button 
                  className="delete-button"
                  onClick={() => handleDelete(index)}
                  disabled={isAdding || isEditingLead}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamManagement;
