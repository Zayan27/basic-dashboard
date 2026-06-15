import { useState, useEffect, useCallback } from 'react';
import { fetchShipments } from '../api/shippingApi';

const STATUS_LABELS = {
  pending: 'Pending',
  in_transit: 'In Transit',
  delivered: 'Delivered',
  delayed: 'Delayed',
  cancelled: 'Cancelled',
  out_for_delivery: 'On Delivery',
  customs_hold: 'Customs Hold',
  returned: 'Returned',
  completed: 'Completed',
};

function ShipmentsTable() {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchShipments(page, pageSize, searchQuery);
      setShipments(data.shipping_data.data);
      setTotalRecords(data.shipping_data.total);
      setTotalPages(data.shipping_data.totalPages);
    } catch (err) {
      console.error('Failed to load shipments:', err);
      setError(err.message || 'Failed to fetch shipment data');
      setShipments([]);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, searchQuery]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== searchQuery) {
        setSearchQuery(searchInput);
        setPage(1);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const formatRoute = (route) => {
    // Route format: "City A → City B"
    const parts = route.split('→').map((p) => p.trim());
    if (parts.length === 2) {
      return { from: parts[0], to: parts[1] };
    }
    return { from: route, to: '' };
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');

      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const startRecord = (page - 1) * pageSize + 1;
  const endRecord = Math.min(page * pageSize, totalRecords);

  return (
    <div className="table-section">
      <div className="table-container animate-fade-in" id="shipments-table-container">
        {/* Table header with search and filters */}
        <div className="table-header">
          <h2 className="table-title">Shipments Data</h2>
          <div className="table-actions">
            <div className="search-input-wrapper">
              <span className="material-icons-outlined">search</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search ID, company, etc..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                id="search-input"
              />
            </div>
            <button className="filter-btn" id="filter-btn">
              <span className="material-icons-outlined" style={{ fontSize: '16px' }}>
                filter_list
              </span>
              Filter
            </button>
            <button className="date-picker-btn" id="date-picker-btn">
              <span className="material-icons-outlined" style={{ fontSize: '16px' }}>
                calendar_today
              </span>
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </button>
          </div>
        </div>

        {/* Error state */}
        {error && !loading && (
          <div className="error-state" id="error-state">
            <span className="material-icons-outlined">error_outline</span>
            <h3>Failed to Load Data</h3>
            <p>{error}</p>
            <button className="retry-btn" onClick={loadData} id="retry-btn">
              <span className="material-icons-outlined" style={{ fontSize: '18px' }}>
                refresh
              </span>
              Retry
            </button>
          </div>
        )}

        {/* Loading state - skeleton rows */}
        {loading && (
          <div id="loading-skeleton">
            {/* Skeleton table header */}
            <div className="skeleton-row" style={{ background: '#faf9fe' }}>
              {[80, 100, 90, 60, 110, 100, 70].map((w, i) => (
                <div key={i} className="skeleton skeleton-cell" style={{ width: `${w}px`, height: '12px' }} />
              ))}
            </div>
            {/* Skeleton rows */}
            {Array.from({ length: pageSize > 8 ? 8 : pageSize }).map((_, i) => (
              <div className="skeleton-row" key={i}>
                {[90, 120, 100, 50, 120, 110, 80].map((w, j) => (
                  <div
                    key={j}
                    className="skeleton skeleton-cell"
                    style={{
                      width: `${w + Math.random() * 20}px`,
                      height: '14px',
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Table data */}
        {!loading && !error && (
          <div className="table-responsive-wrapper">
            <table className="data-table" id="shipments-data-table">
              <thead>
                <tr>
                  <th>Shipping ID</th>
                  <th>Company</th>
                  <th>Product Category</th>
                  <th>Weight</th>
                  <th>Route</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {shipments.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
                      <span className="material-icons-outlined" style={{ fontSize: '36px', display: 'block', marginBottom: '8px' }}>
                        search_off
                      </span>
                      No shipments found
                    </td>
                  </tr>
                ) : (
                  shipments.map((shipment, index) => {
                    const route = formatRoute(shipment.route);
                    return (
                      <tr key={shipment.shipping_id} style={{ animationDelay: `${index * 0.02}s` }}>
                        <td>
                          <span className="shipping-id">#{shipment.shipping_id}</span>
                        </td>
                        <td>
                          <span className="company-name">{shipment.company_name}</span>
                        </td>
                        <td style={{ textTransform: 'capitalize' }}>{shipment.product_category}</td>
                        <td>{shipment.weight.toLocaleString()} kg</td>
                        <td>
                          <div className="route-cell">
                            <span className="route-from">{route.from}</span>
                            {route.to && <span className="route-to">{route.to}</span>}
                          </div>
                        </td>
                        <td>
                          <div className="date-cell">
                            <span className="date-primary">{formatDate(shipment.date)}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${shipment.status}`}>
                            {STATUS_LABELS[shipment.status] || shipment.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer with pagination */}
        {!loading && !error && shipments.length > 0 && (
          <div className="table-footer" id="table-footer">
            <div className="table-footer-info">
              Show{' '}
              <select
                className="page-size-select"
                value={pageSize}
                onChange={handlePageSizeChange}
                id="page-size-select"
              >
                <option value={10}>10</option>
                <option value={12}>12</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>{' '}
              of <strong>{totalRecords.toLocaleString()}</strong> results
            </div>

            <div className="pagination" id="pagination">
              <button
                className="pagination-btn"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                id="pagination-prev"
                aria-label="Previous page"
              >
                <span className="material-icons-outlined">chevron_left</span>
              </button>

              {getPageNumbers().map((p, i) =>
                p === '...' ? (
                  <span className="pagination-dots" key={`dots-${i}`}>
                    ···
                  </span>
                ) : (
                  <button
                    key={p}
                    className={`pagination-btn ${page === p ? 'active' : ''}`}
                    onClick={() => setPage(p)}
                    id={`pagination-page-${p}`}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                className="pagination-btn"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                id="pagination-next"
                aria-label="Next page"
              >
                <span className="material-icons-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShipmentsTable;
