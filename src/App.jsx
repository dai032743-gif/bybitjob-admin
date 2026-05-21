import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsSection from './components/StatsSection';
import TransactionTable from './components/TransactionTable';
import ServicesManagement from './components/ServicesManagement';
import UsersManagement from './components/UsersManagement';
import RecruitmentManagement from './components/RecruitmentManagement';
import SupportBanner from './components/SupportBanner';
import { ExcelIcon, PlusIcon } from './components/Icons';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    return tab || 'payments';
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get('tab');
      if (tab) setActiveTab(tab);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    const params = new URLSearchParams(window.location.search);
    params.set('tab', tab);
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
  };

  // Handle Excel Export click
  const handleExportExcel = () => {
    alert('📊 Đang chuẩn bị xuất báo cáo Excel cho toàn bộ 1.240 giao dịch...');
  };

  // Handle Add New Service click
  const handleAddNewService = () => {
    alert('➕ Đang mở biểu mẫu cấu hình tạo Gói Dịch Vụ Mới...');
  };

  // Dynamic search bar placeholder
  const getSearchPlaceholder = () => {
    if (activeTab === 'services') return 'Tìm kiếm gói dịch vụ...';
    if (activeTab === 'users') return 'Tìm kiếm người dùng, email hoặc ID...';
    if (activeTab === 'recruitment') return 'Tìm kiếm tin tuyển dụng...';
    return 'Tìm kiếm giao dịch, nhà tuyển dụng...';
  };

  return (
    <div className="dashboard-layout">
      {/* 1. Sidebar Left Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={handleTabChange} />

      {/* 2. Main Content Right Side */}
      <main className="main-content">
        {/* Header containing search bar & user tools */}
        <Header 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          placeholder={getSearchPlaceholder()} 
        />

        {/* Tab content switcher */}
        {activeTab === 'payments' ? (
          <>
            {/* Title Section */}
            <div className="page-title-row">
              <div className="title-group">
                <h2 className="page-title">Quản lý thanh toán</h2>
                <p className="page-subtitle">
                  Theo dõi dòng tiền và lịch sử giao dịch dịch vụ của SmallJobs.
                </p>
              </div>
              
              <div className="page-title-actions">
                <button className="excel-btn" onClick={handleExportExcel}>
                  <ExcelIcon size={18} />
                  <span>Xuất báo cáo Excel</span>
                </button>
                <button
                  className="secondary-action-btn"
                  onClick={() => handleTabChange('users')}
                >
                  Users
                </button>
              </div>
            </div>

            {/* Stats: Monthly Revenue & 7-day Weekly Chart */}
            <StatsSection />

            {/* Detailed Transaction Logs list with integrated search */}
            <TransactionTable searchQuery={searchQuery} />
          </>
        ) : activeTab === 'services' ? (
          <>
            {/* Services Title Section */}
            <div className="page-title-row">
              <div className="title-group">
                <h2 className="page-title">Quản lý Gói Dịch Vụ</h2>
                <p className="page-subtitle">
                  Thiết lập và tùy chỉnh các gói quyền lợi cho khách hàng.
                </p>
              </div>
              
              <div className="page-title-actions">
                <button className="excel-btn" onClick={handleAddNewService}>
                  <PlusIcon size={18} />
                  <span>Thêm Gói Mới</span>
                </button>
                <button
                  className="secondary-action-btn"
                  onClick={() => handleTabChange('users')}
                >
                  Users
                </button>
              </div>
            </div>

            {/* Services Pricing Grid & Comparison Table & Footer Stats */}
            <ServicesManagement searchQuery={searchQuery} />
          </>
        ) : activeTab === 'users' ? (
          <UsersManagement searchQuery={searchQuery} />
        ) : activeTab === 'recruitment' ? (
          <RecruitmentManagement searchQuery={searchQuery} />
        ) : (
          /* Coming Soon Placeholder for other tabs */
          <div className="coming-soon-container" style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            color: 'var(--text-secondary)',
            textAlign: 'center',
            padding: '48px 0',
            gap: '16px'
          }}>
            <div style={{
              fontSize: '48px',
              animation: 'bounce 2s infinite'
            }}>✨</div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 700,
              color: 'var(--text-dark)'
            }}>Chức năng đang phát triển</h3>
            <p style={{
              fontSize: '14px',
              maxWidth: '360px',
              lineHeight: 1.5
            }}>
              Mục <strong>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</strong> đang được xây dựng. Vui lòng chuyển lại tab <strong>Payments</strong> hoặc <strong>Services</strong> để xem đầy đủ giao dịch.
            </p>
            <button 
              onClick={() => setActiveTab('payments')}
              style={{
                backgroundColor: 'var(--primary)',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: '8px',
                fontWeight: 600,
                marginTop: '8px',
                boxShadow: '0 4px 12px rgba(0, 98, 255, 0.15)'
              }}
            >
              Quay lại tab Payments
            </button>
          </div>
        )}

        {/* 3. Floating Support/Reconciliation Banner at bottom */}
        <SupportBanner />
      </main>
    </div>
  );
}

export default App;
