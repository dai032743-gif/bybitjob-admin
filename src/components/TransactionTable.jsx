import React, { useState, useMemo } from 'react';
import { 
  BankIcon, 
  CreditCardIcon, 
  WalletIcon, 
  ChevronDownIcon, 
  ChevronLeftIcon, 
  ChevronRightIcon 
} from './Icons';

const TransactionTable = ({ searchQuery = '' }) => {
  // Pagination & Filtering state
  const [activePage, setActivePage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'success', 'failed'
  const [timeFilter, setTimeFilter] = useState('7d'); // '7d', '30d'
  
  // Custom dropdown open states
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const [isTimeDropdownOpen, setIsTimeDropdownOpen] = useState(false);

  // Full mock data matching the screenshot
  const initialTransactions = [
    {
      id: '#SJ-98234',
      recruiter: {
        name: 'TechCorp Solution',
        email: 'tech@corp.vn',
        initials: 'TC',
        avatarBg: '#0284c7', // Slate blue
      },
      package: {
        name: 'SmallJobs Pro++',
        type: 'pro-plus',
      },
      amount: '2.500.000đ',
      amountVal: 2500000,
      method: {
        name: 'Chuyển khoản',
        type: 'bank',
      },
      time: '14:20 - 24/05/2024',
      status: 'success',
    },
    {
      id: '#SJ-98231',
      recruiter: {
        name: 'Design Studio X',
        email: 'hello@studiox.com',
        initials: 'DS',
        avatarBg: '#0f172a', // Dark slate
      },
      package: {
        name: 'Đăng tin nhanh',
        type: 'fast',
      },
      amount: '500.000đ',
      amountVal: 500000,
      method: {
        name: 'Visa / Master',
        type: 'card',
      },
      time: '09:15 - 24/05/2024',
      status: 'failed',
    },
    {
      id: '#SJ-98229',
      recruiter: {
        name: 'Bùi Thanh Tuyền',
        email: 'thanhtuyen@gmail.com',
        initials: 'BT',
        avatarBg: '#8b5cf6', // Violet
      },
      package: {
        name: 'SmallJobs Pro',
        type: 'pro',
      },
      amount: '1.200.000đ',
      amountVal: 1200000,
      method: {
        name: 'Ví MoMo',
        type: 'wallet',
      },
      time: '22:45 - 23/05/2024',
      status: 'success',
    },
    {
      id: '#SJ-98225',
      recruiter: {
        name: 'Gia Lạc Group',
        email: 'hr@gialac.vn',
        initials: 'GL',
        avatarBg: '#0d9488', // Teal
      },
      package: {
        name: 'SmallJobs Pro++',
        type: 'pro-plus',
      },
      amount: '2.500.000đ',
      amountVal: 2500000,
      method: {
        name: 'Chuyển khoản',
        type: 'bank',
      },
      time: '18:10 - 23/05/2024',
      status: 'success',
    },
    // Adding extra mock rows to fill up the pagination demonstration nicely
    {
      id: '#SJ-98218',
      recruiter: {
        name: 'VNG Corporation',
        email: 'recruitment@vng.com.vn',
        initials: 'VN',
        avatarBg: '#ea580c', // Orange
      },
      package: {
        name: 'SmallJobs Pro++',
        type: 'pro-plus',
      },
      amount: '2.500.000đ',
      amountVal: 2500000,
      method: {
        name: 'Chuyển khoản',
        type: 'bank',
      },
      time: '11:30 - 22/05/2024',
      status: 'success',
    },
    {
      id: '#SJ-98214',
      recruiter: {
        name: 'FPT Software',
        email: 'hr@fpt-software.com',
        initials: 'FP',
        avatarBg: '#2563eb', // Blue
      },
      package: {
        name: 'SmallJobs Pro',
        type: 'pro',
      },
      amount: '1.200.000đ',
      amountVal: 1200000,
      method: {
        name: 'Ví MoMo',
        type: 'wallet',
      },
      time: '15:40 - 22/05/2024',
      status: 'success',
    },
    {
      id: '#SJ-98209',
      recruiter: {
        name: 'Shopee Vietnam',
        email: 'careers@shopee.vn',
        initials: 'SP',
        avatarBg: '#f97316',
      },
      package: {
        name: 'Đăng tin nhanh',
        type: 'fast',
      },
      amount: '500.000đ',
      amountVal: 500000,
      method: {
        name: 'Visa / Master',
        type: 'card',
      },
      time: '08:20 - 21/05/2024',
      status: 'failed',
    }
  ];

  // Search and filter logic
  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter((item) => {
      // 1. Filter by Search Query
      const matchesSearch = 
        item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.recruiter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.recruiter.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Filter by Status
      const matchesStatus = 
        statusFilter === 'all' || 
        (statusFilter === 'success' && item.status === 'success') ||
        (statusFilter === 'failed' && item.status === 'failed');

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  // Method Icon rendering helper
  const renderMethodIcon = (type) => {
    switch (type) {
      case 'bank':
        return <BankIcon className="method-icon" size={16} />;
      case 'card':
        return <CreditCardIcon className="method-icon" size={16} />;
      case 'wallet':
        return <WalletIcon className="method-icon" size={16} />;
      default:
        return null;
    }
  };

  // Status Labels in Vietnamese
  const getStatusLabel = (status) => {
    return status === 'success' ? 'Thành công' : 'Thất bại';
  };

  const getStatusFilterLabel = () => {
    if (statusFilter === 'all') return 'Tất cả trạng thái';
    if (statusFilter === 'success') return 'Thành công';
    if (statusFilter === 'failed') return 'Thất bại';
    return 'Lọc trạng thái';
  };

  const getTimeFilterLabel = () => {
    if (timeFilter === '7d') return '7 ngày qua';
    if (timeFilter === '30d') return '30 ngày qua';
    return 'Thời gian';
  };

  return (
    <div className="transaction-card">
      <div className="transaction-card-header">
        <h3 className="transaction-title">Nhật ký giao dịch chi tiết</h3>
        
        <div className="transaction-filters">
          {/* Status Filter Dropdown */}
          <div className="filter-dropdown-wrapper">
            <button 
              className="filter-btn" 
              onClick={() => {
                setIsStatusDropdownOpen(!isStatusDropdownOpen);
                setIsTimeDropdownOpen(false);
              }}
            >
              <span>{getStatusFilterLabel()}</span>
              <ChevronDownIcon size={14} className="chevron" />
            </button>
            {isStatusDropdownOpen && (
              <ul className="filter-dropdown-menu">
                <li onClick={() => { setStatusFilter('all'); setIsStatusDropdownOpen(false); }}>Tất cả trạng thái</li>
                <li onClick={() => { setStatusFilter('success'); setIsStatusDropdownOpen(false); }}>Thành công</li>
                <li onClick={() => { setStatusFilter('failed'); setIsStatusDropdownOpen(false); }}>Thất bại</li>
              </ul>
            )}
          </div>

          {/* Time Filter Dropdown */}
          <div className="filter-dropdown-wrapper">
            <button 
              className="filter-btn" 
              onClick={() => {
                setIsTimeDropdownOpen(!isTimeDropdownOpen);
                setIsStatusDropdownOpen(false);
              }}
            >
              <span>{getTimeFilterLabel()}</span>
              <ChevronDownIcon size={14} className="chevron" />
            </button>
            {isTimeDropdownOpen && (
              <ul className="filter-dropdown-menu">
                <li onClick={() => { setTimeFilter('7d'); setIsTimeDropdownOpen(false); }}>7 ngày qua</li>
                <li onClick={() => { setTimeFilter('30d'); setIsTimeDropdownOpen(false); }}>30 ngày qua</li>
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>MÃ GIAO DỊCH</th>
              <th>NHÀ TUYỂN DỤNG</th>
              <th>GÓI DỊCH VỤ</th>
              <th>SỐ TIỀN</th>
              <th>PHƯƠNG THỨC</th>
              <th>THỜI GIAN</th>
              <th>TRẠNG THÁI</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((item) => (
                <tr key={item.id}>
                  {/* Transaction ID */}
                  <td className="col-id">{item.id}</td>

                  {/* Recruiter Profile */}
                  <td className="col-recruiter">
                    <div className="recruiter-cell">
                      <div 
                        className="recruiter-avatar" 
                        style={{ backgroundColor: item.recruiter.avatarBg }}
                      >
                        {item.recruiter.initials}
                      </div>
                      <div className="recruiter-info">
                        <span className="recruiter-name">{item.recruiter.name}</span>
                        <span className="recruiter-email">{item.recruiter.email}</span>
                      </div>
                    </div>
                  </td>

                  {/* Service Package */}
                  <td className="col-package">
                    <span className={`package-badge ${item.package.type}`}>
                      {item.package.name}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="col-amount">{item.amount}</td>

                  {/* Payment Method */}
                  <td className="col-method">
                    <div className="method-cell">
                      {renderMethodIcon(item.method.type)}
                      <span>{item.method.name}</span>
                    </div>
                  </td>

                  {/* Time */}
                  <td className="col-time">{item.time}</td>

                  {/* Status Badge */}
                  <td className="col-status">
                    <span className={`status-pill ${item.status}`}>
                      <span className="status-dot" />
                      {getStatusLabel(item.status)}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-results">
                  Không tìm thấy giao dịch nào phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="transaction-table-footer">
        <div className="footer-info">
          Hiển thị 1 - {filteredTransactions.length} của 1.240 giao dịch
        </div>
        
        <div className="footer-pagination">
          <button 
            className="pagination-arrow-btn" 
            disabled={activePage === 1}
            onClick={() => setActivePage((prev) => Math.max(prev - 1, 1))}
          >
            <ChevronLeftIcon size={16} />
          </button>
          
          <button 
            className={`pagination-num-btn ${activePage === 1 ? 'active' : ''}`}
            onClick={() => setActivePage(1)}
          >
            1
          </button>
          <button 
            className={`pagination-num-btn ${activePage === 2 ? 'active' : ''}`}
            onClick={() => setActivePage(2)}
          >
            2
          </button>
          <button 
            className={`pagination-num-btn ${activePage === 3 ? 'active' : ''}`}
            onClick={() => setActivePage(3)}
          >
            3
          </button>
          
          <button 
            className="pagination-arrow-btn"
            disabled={activePage === 3}
            onClick={() => setActivePage((prev) => Math.min(prev + 1, 3))}
          >
            <ChevronRightIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;
