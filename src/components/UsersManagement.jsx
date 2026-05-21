import React, { useMemo, useState } from 'react';
import {
  EditIcon,
  TrashIcon,
  FilterListIcon,
  ExcelIcon,
  PlusIcon
} from './Icons';

const usersData = [
  {
    id: '#UID-8821',
    name: 'Nguyễn Minh Anh',
    email: 'minhanh.ng@gmail.com',
    accountType: 'personal',
    role: 'Cá nhân',
    status: 'verified',
    statusLabel: 'Đã xác thực',
    created: '12/10/2023',
    avatar: 'NA'
  },
  {
    id: '#UID-9102',
    name: 'TechNova Solutions',
    email: 'hr@technova.co',
    accountType: 'company',
    role: 'Doanh nghiệp',
    status: 'pending',
    statusLabel: 'Chưa xác thực',
    created: '15/10/2023',
    avatar: 'TN'
  },
  {
    id: '#UID-7754',
    name: 'Trần Quốc Hùng',
    email: 'hung.tq@yahoo.com',
    accountType: 'personal',
    role: 'Cá nhân',
    status: 'blocked',
    statusLabel: 'Đang bị khóa',
    created: '02/11/2023',
    avatar: 'TH'
  },
  {
    id: '#UID-8991',
    name: 'Phạm Hoàng Nam',
    email: 'nam.creative@outlook.com',
    accountType: 'personal',
    role: 'Cá nhân',
    status: 'verified',
    statusLabel: 'Đã xác thực',
    created: '10/11/2023',
    avatar: 'PN'
  },
  {
    id: '#UID-9345',
    name: 'Skyline Corp',
    email: 'contact@skyline.vn',
    accountType: 'company',
    role: 'Doanh nghiệp',
    status: 'verified',
    statusLabel: 'Đã xác thực',
    created: '28/09/2023',
    avatar: 'SC'
  }
];

const UsersManagement = ({ searchQuery = '' }) => {
  const [accountType, setAccountType] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [createdDate, setCreatedDate] = useState('');

  const filteredUsers = useMemo(() => {
    return usersData.filter((user) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        query === '' ||
        user.id.toLowerCase().includes(query) ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

      const matchesAccountType =
        accountType === 'all' || user.accountType === accountType;

      const matchesStatus =
        statusFilter === 'all' || user.status === statusFilter;

      const matchesDate =
        createdDate === '' || user.created === createdDate;

      return matchesSearch && matchesAccountType && matchesStatus && matchesDate;
    });
  }, [searchQuery, accountType, statusFilter, createdDate]);

  const handleAction = (label, userName) => {
    alert(`Đang thực hiện '${label}' cho người dùng ${userName}`);
  };

  const statusClass = (status) => {
    if (status === 'verified') return 'success';
    if (status === 'pending') return 'pending';
    if (status === 'blocked') return 'blocked';
    return '';
  };

  return (
    <div className="users-container">
      <div className="users-header-row">
        <div className="title-group">
          <h2 className="page-title">Quản lý người dùng</h2>
          <p className="page-subtitle">
            Danh sách tất cả người dùng và nhà tuyển dụng trên hệ thống.
          </p>
        </div>

        <div className="users-action-buttons">
          <button className="excel-btn" onClick={() => alert('Xuất báo cáo người dùng...')}>
            <ExcelIcon size={18} />
            <span>Xuất báo cáo</span>
          </button>
          <button className="excel-btn btn-outline" onClick={() => alert('Tạo tài khoản mới...')}>
            <PlusIcon size={18} />
            <span>Tạo tài khoản mới</span>
          </button>
        </div>
      </div>

      <div className="users-filters-card">
        <div className="filter-box">
          <label>Loại tài khoản</label>
          <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
            <option value="all">Tất cả các loại</option>
            <option value="personal">Cá nhân</option>
            <option value="company">Doanh nghiệp</option>
          </select>
        </div>

        <div className="filter-box">
          <label>Trạng thái</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">Tất cả trạng thái</option>
            <option value="verified">Đã xác thực</option>
            <option value="pending">Chưa xác thực</option>
            <option value="blocked">Đang bị khóa</option>
          </select>
        </div>

        <div className="filter-box">
          <label>Thời gian tạo</label>
          <input
            type="text"
            placeholder="mm/dd/yyyy"
            value={createdDate}
            onChange={(e) => setCreatedDate(e.target.value)}
          />
        </div>

        <button
          className="filter-clear-btn"
          onClick={() => {
            setAccountType('all');
            setStatusFilter('all');
            setCreatedDate('');
          }}
        >
          Xóa bộ lọc
        </button>
      </div>

      <div className="transaction-card users-table-card">
        <div className="transaction-card-header">
          <div>
            <h3 className="transaction-title">Danh sách người dùng</h3>
            <p className="page-subtitle" style={{ marginTop: 6 }}>
              Hiển thị {filteredUsers.length} trên {usersData.length} người dùng.
            </p>
          </div>
          <div className="transaction-filters">
            <button className="filter-btn" onClick={() => alert('Tìm kiếm nâng cao...')}>
              <FilterListIcon size={16} />
              Lọc nâng cao
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="transaction-table users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Người dùng</th>
                <th>Loại tài khoản</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="col-id">{user.id}</td>
                    <td>
                      <div className="user-cell">
                        <div className="user-avatar">{user.avatar}</div>
                        <div className="user-info">
                          <span className="recruiter-name">{user.name}</span>
                          <span className="recruiter-email">{user.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`package-badge ${user.accountType}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill ${statusClass(user.status)}`}>
                        <span className="status-dot" />
                        {user.statusLabel}
                      </span>
                    </td>
                    <td className="col-time">{user.created}</td>
                    <td>
                      <div className="actions-cell">
                        <button
                          className="action-icon-btn edit"
                          onClick={() => handleAction('Chỉnh sửa', user.name)}
                          title="Chỉnh sửa"
                        >
                          <EditIcon size={16} />
                        </button>
                        <button
                          className="action-icon-btn delete"
                          onClick={() => handleAction('Khoá/Tắt', user.name)}
                          title="Khoá/Tắt"
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-results">
                    Không tìm thấy người dùng phù hợp với bộ lọc.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="transaction-table-footer">
          <div className="footer-info">
            Hiển thị {filteredUsers.length} trong {usersData.length} người dùng.
          </div>
          <div className="footer-pagination">
            <button className="pagination-arrow-btn" disabled>
              <span>{'<'}</span>
            </button>
            <button className="pagination-num-btn active">1</button>
            <button className="pagination-num-btn">2</button>
            <button className="pagination-num-btn">3</button>
            <button className="pagination-arrow-btn">
              <span>{'>'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="users-summary-grid">
        <div className="users-summary-card blue-card">
          <span className="summary-label">Tổng người dùng</span>
          <span className="summary-value">12,408</span>
          <span className="summary-note">+12% tháng này</span>
        </div>
        <div className="users-summary-card cyan-card">
          <span className="summary-label">Doanh nghiệp</span>
          <span className="summary-value">1,562</span>
          <span className="summary-note">85% đã xác thực</span>
        </div>
        <div className="users-summary-card orange-card">
          <span className="summary-label">Chờ xác thực</span>
          <span className="summary-value">84</span>
          <span className="summary-note">Yêu cầu mới cần xử lý ngay</span>
        </div>
        <div className="users-summary-card pink-card">
          <span className="summary-label">Tài khoản bị khóa</span>
          <span className="summary-value">12</span>
          <span className="summary-note">Vi phạm chính sách cộng đồng</span>
        </div>
      </div>
    </div>
  );
};

export default UsersManagement;
