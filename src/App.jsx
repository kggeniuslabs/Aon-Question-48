import React, { useEffect, useMemo, useState } from 'react';
import './App.css';

const initialData = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Senior Developer",
    team: "Frontend",
    experience: "6 years",
    location: "Chennai",
    email: "sarah@company.com",
    status: "Active",
    description: "Full-stack developer with expertise in React, Node.js, and cloud architecture.",
    performance: 95
  },
  {
    id: 2,
    name: "Mike Chen",
    role: "DevOps Engineer",
    team: "Platform",
    experience: "5 years",
    location: "Bengaluru",
    email: "mike@company.com",
    status: "Active",
    description: "Infrastructure specialist managing CI/CD pipelines, Docker, and AWS deployments.",
    performance: 88
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "UI/UX Designer",
    team: "Design",
    experience: "4 years",
    location: "Hyderabad",
    email: "emily@company.com",
    status: "Active",
    description: "Creative designer focused on user-centered design principles and product usability.",
    performance: 92
  },
  {
    id: 4,
    name: "David Kim",
    role: "Product Manager",
    team: "Product",
    experience: "7 years",
    location: "Pune",
    email: "david@company.com",
    status: "On Leave",
    description: "Strategic product leader managing cross-functional teams and delivery timelines.",
    performance: 90
  }
];

const emptyForm = {
  name: '',
  role: '',
  team: '',
  experience: '',
  location: '',
  email: '',
  status: 'Active',
  performance: '',
  description: ''
};

function MemberCard({ member }) {
  const initials = member.name
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="card">
      <div className="card-top">
        <div className="avatar">{initials}</div>
        <div>
          <h3 className="card-title">{member.name}</h3>
          <p className="card-role">{member.role}</p>
        </div>
      </div>

      <div className="badge-row">
        <span className="badge">{member.team}</span>
        <span className={`status-badge ${member.status === 'Active' ? 'active' : 'leave'}`}>
          {member.status}
        </span>
      </div>

      <p className="card-description">{member.description}</p>

      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Experience</span>
          <span className="info-value">{member.experience}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Location</span>
          <span className="info-value">{member.location}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email</span>
          <span className="info-value">{member.email}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Performance</span>
          <span className="info-value">{member.performance}%</span>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [members, setMembers] = useState(initialData);
  const [filteredData, setFilteredData] = useState(initialData);
  const [viewMode, setViewMode] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    setFilteredData(initialData);
  }, []);

  const totalMembers = members.length;

  const avgPerformance = useMemo(() => {
    if (!members.length) return 0;
    const total = members.reduce((sum, member) => sum + member.performance, 0);
    return Math.round(total / members.length);
  }, [members]);

  const activeMembers = useMemo(() => {
    return members.filter(member => member.status === 'Active').length;
  }, [members]);

  const applySearch = (list, term) => {
    if (!term.trim()) return list;
    return list.filter(member =>
      member.name.toLowerCase().includes(term.toLowerCase()) ||
      member.role.toLowerCase().includes(term.toLowerCase()) ||
      member.team.toLowerCase().includes(term.toLowerCase())
    );
  };

  const showAllMembers = () => {
    setFilteredData(applySearch(members, searchTerm));
    setViewMode('all');
  };

  const sortByPerformance = () => {
    const sorted = [...members].sort((a, b) => b.performance - a.performance);
    setFilteredData(applySearch(sorted, searchTerm));
    setViewMode('sorted');
  };

  const filterHighPerformers = () => {
    const top = members.filter(member => member.performance >= 90);
    setFilteredData(applySearch(top, searchTerm));
    setViewMode('top');
  };

  const resetDashboard = () => {
    setSearchTerm('');
    setFilteredData(members);
    setViewMode('all');
    setFormData(emptyForm);
    setErrors({});
    setShowForm(false);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);

    let baseList = [...members];

    if (viewMode === 'sorted') {
      baseList.sort((a, b) => b.performance - a.performance);
    }

    if (viewMode === 'top') {
      baseList = baseList.filter(member => member.performance >= 90);
    }

    setFilteredData(applySearch(baseList, value));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'performance' ? value.replace(/\D/g, '') : value
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (!formData.team.trim()) newErrors.team = 'Team is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';

    if (!formData.performance.trim()) {
      newErrors.performance = 'Performance is required';
    } else {
      const score = Number(formData.performance);
      if (score < 0 || score > 100) {
        newErrors.performance = 'Performance must be between 0 and 100';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddMember = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const newMember = {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      team: formData.team,
      experience: formData.experience || 'Not added',
      location: formData.location || 'Not added',
      email: formData.email,
      status: formData.status,
      performance: Number(formData.performance),
      description: formData.description || 'No description added yet.'
    };

    const updatedMembers = [...members, newMember];

    setMembers(updatedMembers);
    setFilteredData(applySearch(updatedMembers, searchTerm));
    setFormData(emptyForm);
    setErrors({});
    setShowForm(false);
    setViewMode('all');
  };

  const handleCancelForm = () => {
    setFormData(emptyForm);
    setErrors({});
    setShowForm(false);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <p className="eyebrow">Team Dashboard</p>
          <h1>Manage Your Team Easily</h1>
          <p className="subtitle">
            View team members, sort performance, search quickly, and add new people only when needed.
          </p>
        </header>

        <section className="summary-grid">
          <div className="summary-card">
            <span className="summary-label">Total Members</span>
            <strong>{totalMembers}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-label">Active Members</span>
            <strong>{activeMembers}</strong>
          </div>
          <div className="summary-card">
            <span className="summary-label">Average Performance</span>
            <strong>{avgPerformance}%</strong>
          </div>
        </section>

        <section className="toolbar">
          <input
            type="text"
            placeholder="Search by name, role, or team"
            className="search-input"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            aria-label="Search members"
          />

          <div className="controls">
            <button className="btn primary" onClick={showAllMembers}>All Members</button>
            <button className="btn" onClick={sortByPerformance}>Sort by Performance</button>
            <button className="btn" onClick={filterHighPerformers}>Top Performers</button>
            <button className="btn success" onClick={() => setShowForm(true)}>
              Add New Member
            </button>
            <button className="btn muted" onClick={resetDashboard}>Reset</button>
          </div>
        </section>

        {showForm && (
          <section className="form-section">
            <div className="section-heading">
              <h2>Add New Member</h2>
              <span className="view-indicator">
                {viewMode === 'all' && 'Showing all members'}
                {viewMode === 'sorted' && 'Sorted by performance'}
                {viewMode === 'top' && 'Top performers only'}
              </span>
            </div>

            <form className="member-form" onSubmit={handleAddMember}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <small className="error-text">{errors.name}</small>}
                </div>

                <div className="form-field">
                  <label htmlFor="role">Role</label>
                  <input
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                  />
                  {errors.role && <small className="error-text">{errors.role}</small>}
                </div>

                <div className="form-field">
                  <label htmlFor="team">Team</label>
                  <input
                    id="team"
                    name="team"
                    value={formData.team}
                    onChange={handleChange}
                  />
                  {errors.team && <small className="error-text">{errors.team}</small>}
                </div>

                <div className="form-field">
                  <label htmlFor="experience">Experience</label>
                  <input
                    id="experience"
                    name="experience"
                    placeholder="e.g. 3 years"
                    value={formData.experience}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <small className="error-text">{errors.email}</small>}
                </div>

                <div className="form-field">
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="performance">Performance</label>
                  <input
                    id="performance"
                    name="performance"
                    placeholder="0 - 100"
                    value={formData.performance}
                    onChange={handleChange}
                  />
                  {errors.performance && (
                    <small className="error-text">{errors.performance}</small>
                  )}
                </div>

                <div className="form-field full-width">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn success">
                  Save Member
                </button>
                <button type="button" className="btn muted" onClick={handleCancelForm}>
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        <section className="cards-section">
          <div className="cards-header">
            <h2>Team Members</h2>
            <span className="cards-count">{filteredData.length} shown</span>
          </div>

          <div className="cards-grid">
            {filteredData.length === 0 ? (
              <div className="empty-state">No members found for this view.</div>
            ) : (
              filteredData.map(member => (
                <MemberCard key={member.id} member={member} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;