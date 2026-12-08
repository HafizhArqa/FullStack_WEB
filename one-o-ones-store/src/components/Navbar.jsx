import React from 'react';
import { ArchiveBoxIcon } from '@heroicons/react/24/outline';

function Navbar({ totalItems, apiStatus = 'connected' }) {
  const statusLabel =
    apiStatus === 'connected'
      ? 'PostgreSQL Terhubung'
      : apiStatus === 'loading'
        ? 'Menghubungkan API...'
        : 'API Offline';

  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Logo & Brand */}
        <div className="navbar-brand">
          <div className="brand-badge">
            <span className="brand-badge-text">101</span>
          </div>
          <div className="brand-text">
            <h1 className="brand-title">ONE 'O ONES</h1>
            <span className="brand-subtitle">Official Merch & Vinyl Catalog</span>
          </div>
        </div>

        {/* Center / Course & Database Tag */}
        <div className={`navbar-pill status-${apiStatus}`}>
          <span className="pill-dot"></span>
          <span className="pill-text">
            Bab 10 • Prisma & PostgreSQL ({statusLabel})
          </span>
        </div>

        {/* Right Info */}
        <div className="navbar-actions">
          <div className="catalog-counter" title="Total item tersimpan di PostgreSQL">
            <ArchiveBoxIcon className="counter-icon-svg" />
            <span className="counter-label">Total DB:</span>
            <span className="counter-value">{totalItems} Item</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
