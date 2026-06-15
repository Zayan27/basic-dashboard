const navItems = [
  { icon: 'dashboard', label: 'Dashboard', active: true },
  { icon: 'local_shipping', label: 'Tracking', active: false },
  { icon: 'inventory_2', label: 'Shipments', active: false },
];

const otherItems = [
  { icon: 'settings', label: 'Settings' },
  { icon: 'logout', label: 'Log out' },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`} id="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <span className="material-icons-outlined" style={{ fontSize: '20px' }}>
            local_shipping
          </span>
        </div>
        <span className="sidebar-logo-text">PrimaConsulting</span>
      </div>

      {/* General section */}
      <div className="sidebar-section-label">General</div>
      <ul className="sidebar-nav">
        {navItems.map((item) => (
          <li key={item.label}>
            <a
              href="#"
              className={`sidebar-nav-item ${item.active ? 'active' : ''}`}
              id={`nav-${item.label.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                if (window.innerWidth <= 1024) onClose();
              }}
            >
              <span className="material-icons-outlined">{item.icon}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/* Others section */}
      <div className="sidebar-section-label">Others</div>
      <ul className="sidebar-nav" style={{ marginBottom: '24px' }}>
        {otherItems.map((item) => (
          <li key={item.label}>
            <a
              href="#"
              className="sidebar-nav-item"
              id={`nav-${item.label.toLowerCase().replace(' ', '-')}`}
              onClick={(e) => e.preventDefault()}
            >
              <span className="material-icons-outlined">{item.icon}</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
