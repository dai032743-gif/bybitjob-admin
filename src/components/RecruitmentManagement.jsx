import React, { useMemo, useState } from 'react';
import { ExcelIcon, CheckIcon, CloseIcon } from './Icons';

const recruitmentData = [
  {
    id: 'REC-001',
    title: 'Chuyên viên Mobile App Developer',
    salary: '15tr - 25tr VNĐ',
    company: 'TechGlobal JSC',
    companyLogo: 'TG',
    posted: '12/10/2023',
    deadline: '30/11/2023',
    status: 'pending',
    statusLabel: 'Chờ duyệt'
  },
  {
    id: 'REC-002',
    title: 'Nhân viên Content Marketing',
    salary: '10tr - 15tr VNĐ',
    company: 'Creative HUB',
    companyLogo: 'CH',
    posted: '10/10/2023',
    deadline: '15/12/2023',
    status: 'live',
    statusLabel: 'Đang mở'
  },
  {
    id: 'REC-003',
    title: 'Trưởng nhóm Kinh doanh (Sales Lead)',
    salary: 'Thoả thuận',
    company: 'Sunrise Trading',
    companyLogo: 'ST',
    posted: '05/09/2023',
    deadline: '05/10/2023',
    status: 'closed',
    statusLabel: 'Đã đóng'
  },
  {
    id: 'REC-004',
    title: 'Chuyên viên tuyển dụng IT',
    salary: '18tr - 30tr VNĐ',
    company: 'Skyline Corp',
    companyLogo: 'SC',
    posted: '22/10/2023',
    deadline: '20/11/2023',
    status: 'pending',
    statusLabel: 'Chờ duyệt'
  }
];

const statusClass = (status) => {
  if (status === 'pending') return 'pending';
  if (status === 'live') return 'success';
  if (status === 'closed') return 'blocked';
  return '';
};

const RecruitmentManagement = ({ searchQuery = '' }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [companyFilter, setCompanyFilter] = useState('all');

  const companies = useMemo(
    () => ['all', ...new Set(recruitmentData.map((item) => item.company))],
    []
  );

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return recruitmentData.filter((job) => {
      const matchesSearch =
        query === '' ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.salary.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === 'all' || job.status === statusFilter;

      const matchesCompany =
        companyFilter === 'all' || job.company === companyFilter;

      return matchesSearch && matchesStatus && matchesCompany;
    });
  }, [searchQuery, statusFilter, companyFilter]);

  return (
    <div className="recruitment-container">
      <div className="recruitment-top-card">
        <div className="recruitment-filter-panel">
          <div className="filter-header">
            <div>
              <h2 className="page-title">Quản lý bài tuyển dụng</h2>
              <p className="page-subtitle">
                Quản lý, kiểm duyệt và điều phối các tin đăng từ nhà tuyển dụng.
              </p>
            </div>
            <button className="quick-review-btn" onClick={() => alert('Mở kiểm duyệt nhanh...')}>
              Kiểm duyệt nhanh
            </button>
          </div>

          <div className="recruitment-filter-bar">
            <div className="filter-box">
              <label>Lọc theo trạng thái</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">Tất cả trạng thái</option>
                <option value="pending">Chờ duyệt</option>
                <option value="live">Đang mở</option>
                <option value="closed">Đã đóng</option>
              </select>
            </div>

            <div className="filter-box">
              <label>Nhà tuyển dụng</label>
              <select value={companyFilter} onChange={(e) => setCompanyFilter(e.target.value)}>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company === 'all' ? 'Tất cả đối tác' : company}
                  </option>
                ))}
              </select>
            </div>

            <button className="apply-filter-btn" onClick={() => alert('Áp dụng bộ lọc...')}>
              Áp dụng lọc
            </button>
          </div>
        </div>

        <div className="recruitment-summary-card">
          <span className="summary-card-label">Tin chờ duyệt</span>
          <strong className="summary-card-number">24</strong>
          <span className="summary-card-note">Cần xử lý ngay trong hôm nay</span>
        </div>
      </div>

      <div className="recruitment-table-card transaction-card">
        <div className="transaction-card-header">
          <div>
            <h3 className="transaction-title">Danh sách tin tuyển dụng</h3>
            <p className="page-subtitle" style={{ marginTop: 6 }}>
              Hiển thị {filteredJobs.length} trên {recruitmentData.length} tin đăng.
            </p>
          </div>
          <button className="excel-btn" onClick={() => alert('Xuất báo cáo tuyển dụng...')}>
            <ExcelIcon size={18} />
            <span>Xuất báo cáo</span>
          </button>
        </div>

        <div className="table-responsive">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>THÔNG TIN TIN ĐĂNG</th>
                <th>NHÀ TUYỂN DỤNG</th>
                <th>NGÀY ĐĂNG / HẠN</th>
                <th>TRẠNG THÁI</th>
                <th>THAO TÁC</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td>
                      <div className="job-info-cell">
                        <div className="job-title-block">
                          <strong>{job.title}</strong>
                          <span className="job-salary">{job.salary}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="company-cell">
                        <div className="company-avatar">{job.companyLogo}</div>
                        <span className="company-name">{job.company}</span>
                      </div>
                    </td>
                    <td>
                      <div className="job-dates">
                        <span>{job.posted}</span>
                        <span className="job-deadline">Hết hạn: {job.deadline}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-pill ${statusClass(job.status)}`}>
                        <span className="status-dot" />
                        {job.statusLabel}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button className="action-icon-btn approve" onClick={() => alert(`Duyệt ${job.title}`)}>
                          <CheckIcon size={16} />
                        </button>
                        <button className="action-icon-btn reject" onClick={() => alert(`Từ chối ${job.title}`)}>
                          <CloseIcon size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-results">
                    Không tìm thấy tin tuyển dụng phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="transaction-table-footer">
          <div className="footer-info">
            Hiển thị {filteredJobs.length} trong {recruitmentData.length} tin đăng.
          </div>
          <div className="footer-pagination">
            <button className="pagination-arrow-btn" disabled>{'<'} </button>
            <button className="pagination-num-btn active">1</button>
            <button className="pagination-num-btn">2</button>
            <button className="pagination-num-btn">3</button>
            <button className="pagination-arrow-btn">{'>'}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentManagement;
