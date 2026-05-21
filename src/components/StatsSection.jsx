import React from 'react';

const StatsSection = () => {
  const chartData = [
    { day: 'T2', height: '28%', active: false },
    { day: 'T3', height: '48%', active: false },
    { day: 'T4', height: '68%', active: false },
    { day: 'T5', height: '54%', active: true },
    { day: 'T6', height: '63%', active: false },
    { day: 'T7', height: '85%', active: false },
    { day: 'CN', height: '50%', active: false },
  ];

  return (
    <section className="stats-section">
      {/* Left Card: Total Revenue */}
      <div className="stats-card-revenue">
        <div className="revenue-card-content">
          <span className="revenue-title">TỔNG DOANH THU THÁNG</span>
          <h2 className="revenue-amount">124.500.000đ</h2>
          <div className="revenue-badge-container">
            <span className="revenue-percentage-badge">
              <span className="percentage-arrow">↗</span>12.5%
            </span>
            <span className="revenue-period">So với tháng trước</span>
          </div>
        </div>
      </div>

      {/* Right Card: 7-day Revenue Chart */}
      <div className="stats-card-chart">
        <div className="chart-header">
          <h3 className="chart-title">Tóm tắt doanh thu 7 ngày</h3>
          <div className="chart-legend">
            <span className="legend-item">
              <span className="legend-dot success" />
              Thành công
            </span>
            <span className="legend-item">
              <span className="legend-dot error" />
              Thất bại
            </span>
          </div>
        </div>

        <div className="chart-body">
          <div className="chart-bars-container">
            {chartData.map((data, index) => (
              <div key={index} className="chart-column">
                <div className="chart-bar-wrapper">
                  <div 
                    className={`chart-bar ${data.active ? 'active' : ''}`} 
                    style={{ height: data.height }}
                    title={`Doanh thu ${data.day}: ${data.height}`}
                  />
                </div>
                <span className="chart-label">{data.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
