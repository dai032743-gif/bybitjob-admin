import React from 'react';
import { 
  DashboardIcon, 
  UsersIcon, 
  RecruitmentIcon, 
  ServicesIcon, 
  PaymentsIcon 
} from './Icons';
import adminAvatar from '../assets/admin_profile.png';

const Sidebar = ({ activeTab = 'payments', setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: DashboardIcon },
    { id: 'users', label: 'Users', Icon: UsersIcon },
    { id: 'recruitment', label: 'Recruitment', Icon: RecruitmentIcon },
    { id: 'services', label: 'Services', Icon: ServicesIcon },
    { id: 'payments', label: 'Payments', Icon: PaymentsIcon },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h1 className="brand-logo">SmallJobs Admin</h1>
        <p className="brand-subtext">Management Console</p>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const IconComponent = item.Icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              className={`menu-item ${isActive ? 'active' : ''}`}
              onClick={() => setActiveTab && setActiveTab(item.id)}
            >
              <IconComponent size={20} className="menu-icon" />
              <span className="menu-label">{item.label}</span>
              {isActive && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="admin-profile">
          <div className="admin-avatar-container">
            <img 
              src={adminAvatar} 
              alt="Admin User" 
              className="admin-avatar"
              onError={(e) => {
                // Fallback in case of image load issues
                e.target.src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200";
              }}
            />
          </div>
          <div className="admin-info">
            <h4 className="admin-name">{activeTab === 'services' ? 'Admin Root' : 'Admin User'}</h4>
            <p className="admin-role">System Master</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
