import React, { useState, useMemo } from 'react';
import { 
  LeafIcon, 
  RocketIcon, 
  StarIcon, 
  CheckCircleIcon,
  FilterListIcon,
  ExcelIcon,
  EditIcon,
  TrashIcon
} from './Icons';

const ServicesManagement = ({ searchQuery = '' }) => {
  // Mock data for the comparison table that the user can delete or search
  const [packages, setPackages] = useState([
    {
      id: 'starter',
      name: 'Starter',
      price: 'Free',
      posts: '5 job postings',
      duration: '7 days visibility',
      featured: 'No',
      status: 'Active',
      badge: 'starter',
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$49/mo',
      posts: '25 job postings',
      duration: '30 days visibility',
      featured: 'Yes',
      status: 'Active',
      badge: 'pro',
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$149/mo',
      posts: 'Unlimited postings',
      duration: '90 days visibility',
      featured: 'Yes',
      status: 'Active',
      badge: 'premium',
    },
    {
      id: 'legacy',
      name: 'Starter Plus (Legacy)',
      price: '$19/mo',
      posts: '10 job postings',
      duration: '14 days visibility',
      featured: 'No',
      status: 'Inactive',
      badge: 'legacy',
    }
  ]);

  // Handle delete interaction
  const handleDelete = (id, name) => {
    if (window.confirm(`⚠️ Bạn có chắc chắn muốn xóa gói dịch vụ "${name}" không?`)) {
      setPackages(packages.filter(p => p.id !== id));
      alert(`Đã xóa gói "${name}" thành công!`);
    }
  };

  // Filter comparison table based on search
  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return packages.filter((pkg) =>
      query === '' ||
      pkg.name.toLowerCase().includes(query) ||
      pkg.posts.toLowerCase().includes(query) ||
      pkg.duration.toLowerCase().includes(query) ||
      pkg.featured.toLowerCase().includes(query) ||
      pkg.status.toLowerCase().includes(query)
    );
  }, [packages, searchQuery]);

  const handleEdit = (name) => {
    alert(`✏️ Chỉnh sửa ${name}`);
  };

  return (
    <div className="services-container">
      <div className="services-header-row">
        <div className="services-title-group">
          <span className="tagline">Service Packages</span>
          <h2 className="page-title">Manage service tiers and job visibility for your clients.</h2>
        </div>
        <button className="add-package-btn" onClick={() => alert('Add New Package')}>
          + Add New Package
        </button>
      </div>

      <div className="services-pricing-grid">
        <div className="services-pricing-card">
          <div className="card-top-row">
            <div className="icon-circle bg-leaf">
              <LeafIcon className="card-svg-icon text-leaf" size={22} />
            </div>
          </div>
          <div className="card-body-details">
            <h3 className="card-package-title">Starter</h3>
            <div className="card-package-price">
              <span className="price-num">Free</span>
              <span className="price-unit">/month</span>
            </div>
            <ul className="card-benefits-list">
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>5 job postings</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>7 days visibility</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>Basic support</span>
              </li>
            </ul>
            <button className="pricing-btn btn-outline" onClick={() => handleEdit('Starter')}>Edit Package</button>
          </div>
        </div>

        <div className="services-pricing-card active">
          <div className="card-top-row">
            <div className="icon-circle bg-white">
              <RocketIcon className="card-svg-icon text-white" size={22} />
            </div>
            <span className="card-badge">Most Popular</span>
          </div>
          <div className="card-body-details">
            <h3 className="card-package-title">Pro</h3>
            <div className="card-package-price">
              <span className="price-num">$49</span>
              <span className="price-unit">/month</span>
            </div>
            <ul className="card-benefits-list text-white">
              <li>
                <CheckCircleIcon className="benefit-check text-white" size={16} />
                <span>25 job postings</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check text-white" size={16} />
                <span>30 days visibility</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check text-white" size={16} />
                <span>Featured positioning</span>
              </li>
            </ul>
            <button className="pricing-btn btn-solid-white" onClick={() => handleEdit('Pro')}>Edit Package</button>
          </div>
        </div>

        <div className="services-pricing-card star-card-bg">
          <div className="card-top-row">
            <div className="icon-circle bg-star">
              <StarIcon className="card-svg-icon text-star" size={22} />
            </div>
          </div>
          <div className="card-body-details">
            <h3 className="card-package-title">Premium</h3>
            <div className="card-package-price">
              <span className="price-num">$149</span>
              <span className="price-unit">/month</span>
            </div>
            <ul className="card-benefits-list">
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>Unlimited postings</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>90 days visibility</span>
              </li>
              <li>
                <CheckCircleIcon className="benefit-check" size={16} />
                <span>Priority support</span>
              </li>
            </ul>
            <button className="pricing-btn btn-outline" onClick={() => handleEdit('Premium')}>Edit Package</button>
          </div>
        </div>
      </div>

      <div className="comparison-section">
        <div className="comparison-header">
          <h3 className="comparison-title">Detailed Comparison</h3>
          <div className="comparison-actions">
            <button className="action-circle-btn" onClick={() => alert('Sort')}>
              <FilterListIcon size={16} />
            </button>
            <button className="action-circle-btn" onClick={() => alert('Download')}>
              <ExcelIcon size={16} />
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>PACKAGE NAME</th>
                <th>PRICE</th>
                <th>POSTINGS LIMIT</th>
                <th>VISIBILITY DURATION</th>
                <th>FEATURED LABEL</th>
                <th>ACTIVE STATUS</th>
                <th className="text-center">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredPackages.map((item) => (
                <tr key={item.id}>
                  <td className="col-name">{item.name}</td>
                  <td>{item.price}</td>
                  <td>{item.posts}</td>
                  <td>{item.duration}</td>
                  <td>
                    <span className={`position-badge ${item.badge || item.positionType}`}>
                      {item.featured || item.position}
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill ${item.status === 'Inactive' ? 'blocked' : 'success'}`}>
                      <span className="status-dot" />{item.status}
                    </span>
                  </td>
                  <td className="text-center">
                    <div className="actions-cell">
                      <button className="action-icon-btn edit" onClick={() => handleEdit(item.name)} title="Edit">
                        <EditIcon size={16} />
                      </button>
                      <button className="action-icon-btn delete" onClick={() => handleDelete(item.id, item.name)} title="Delete">
                        <TrashIcon size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="comparison-footer">
          <span>Showing {filteredPackages.length} of {packages.length} service packages</span>
          <div className="footer-pagination">
            <button className="pagination-text-btn" disabled>Previous</button>
            <button className="pagination-text-btn">Next</button>
          </div>
        </div>
      </div>

      <div className="services-analytics-card">
        <div className="analytics-summary">
          <div className="analytics-tag">Package Analytics Insight</div>
          <h3 className="analytics-title">The ‘Pro’ package has seen a 24% increase in conversion rates this month.</h3>
          <p className="analytics-description">
            Consider adding more ‘Visibility Duration’ as it’s the most requested feature from the ‘Starter’ tier users.
          </p>

          <div className="analytics-metrics-grid">
            <div className="metric-box">
              <span className="metric-label">Conversion Rate</span>
              <strong className="metric-value">12.4%</strong>
              <span className="metric-note">+2.1%</span>
            </div>
            <div className="metric-box">
              <span className="metric-label">Monthly Revenue</span>
              <strong className="metric-value">$4.2k</strong>
              <span className="metric-note">+8.5%</span>
            </div>
          </div>
        </div>

        <div className="analytics-visual">
          <div className="chart-mock">
            <div className="chart-bar bar-1"><span>35%</span></div>
            <div className="chart-bar bar-2"><span>50%</span></div>
            <div className="chart-bar bar-3"><span>80%</span></div>
            <div className="chart-bar bar-4"><span>65%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesManagement;
