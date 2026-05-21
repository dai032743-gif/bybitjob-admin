import React from 'react';

const SupportBanner = () => {
  return (
    <div className="support-banner-container">
      <div className="support-banner">
        <span className="support-text">Cần hỗ trợ đối soát?</span>
        <button 
          className="support-btn"
          onClick={() => alert('Đang kết nối tới Bộ phận Kế toán của SmallJobs...')}
        >
          Liên hệ Kế toán
        </button>
      </div>
    </div>
  );
};

export default SupportBanner;
