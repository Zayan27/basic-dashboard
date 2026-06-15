function Header() {
  return (
    <header className="dashboard-header" id="dashboard-header">
      <h1 className="header-title">Dashboard</h1>

      <div className="header-profile" id="user-profile">
        <div className="header-profile-info">
          <div className="header-profile-name">Dea Putri</div>
          <div className="header-profile-role">Manager</div>
        </div>
        <div className="header-avatar">DP</div>
      </div>
    </header>
  );
}

export default Header;
