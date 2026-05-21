import React from 'react';
import { SearchIcon, BellIcon, SettingsIcon } from './Icons';

const Header = ({ searchQuery = '', setSearchQuery, placeholder = "Tìm kiếm giao dịch, nhà tuyển dụng..." }) => {
  return (
    <header className="header">
      <div className="header-search-container">
        <SearchIcon className="search-icon" size={18} />
        <input
          type="text"
          placeholder={placeholder}
          className="header-search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <button className="action-btn bell-btn" aria-label="Notifications">
          <BellIcon size={20} />
          <span className="notification-badge" />
        </button>
        <button className="action-btn settings-btn" aria-label="Settings">
          <SettingsIcon size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
