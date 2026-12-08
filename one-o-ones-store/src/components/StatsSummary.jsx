import React from 'react';
import {
  MusicalNoteIcon,
  ArchiveBoxIcon,
  TagIcon,
  RectangleStackIcon,
} from '@heroicons/react/24/outline';

function StatsSummary({ products, stats }) {
  const totalProducts = stats?.totalProducts ?? products.length;
  const totalStock =
    stats?.totalStock ??
    products.reduce((acc, item) => acc + Number(item.stock || 0), 0);
  const avgPrice =
    stats?.averagePrice !== undefined
      ? Number(stats.averagePrice).toFixed(2)
      : products.length > 0
        ? (
            products.reduce((acc, item) => acc + Number(item.price || 0), 0) /
            products.length
          ).toFixed(2)
        : '0.00';

  const categoriesCount =
    stats?.categoriesCount ?? new Set(products.map((p) => p.category)).size;
  const lowStockCount =
    stats?.lowStockCount ??
    products.filter((item) => Number(item.stock) < 8).length;
  const byCategory = stats?.byCategory ?? [];

  return (
    <section className="stats-wrapper" aria-label="Ringkasan Statistik Katalog">
      <div className="stats-grid">
        <div className="stat-card stat-cyan">
          <div className="stat-icon-wrapper">
            <MusicalNoteIcon className="stat-icon-svg" />
          </div>
          <div className="stat-details">
            <span className="stat-label">Total Produk (DB)</span>
            <span className="stat-number">{totalProducts}</span>
            <span className="stat-desc">
              {lowStockCount > 0
                ? `${lowStockCount} produk stok menipis`
                : 'Semua stok aman'}
            </span>
          </div>
        </div>

        <div className="stat-card stat-amber">
          <div className="stat-icon-wrapper">
            <ArchiveBoxIcon className="stat-icon-svg" />
          </div>
          <div className="stat-details">
            <span className="stat-label">Total Stok Fisik</span>
            <span className="stat-number">{totalStock}</span>
            <span className="stat-desc">Unit tersimpan permanen</span>
          </div>
        </div>

        <div className="stat-card stat-teal">
          <div className="stat-icon-wrapper">
            <TagIcon className="stat-icon-svg" />
          </div>
          <div className="stat-details">
            <span className="stat-label">Rata-rata Harga</span>
            <span className="stat-number">${avgPrice}</span>
            <span className="stat-desc">
              {stats && stats.totalProducts > 0
                ? `Rentang $${Number(stats.minPrice).toFixed(0)} - $${Number(stats.maxPrice).toFixed(0)}`
                : 'Per rilisan produk'}
            </span>
          </div>
        </div>

        <div className="stat-card stat-purple">
          <div className="stat-icon-wrapper">
            <RectangleStackIcon className="stat-icon-svg" />
          </div>
          <div className="stat-details">
            <span className="stat-label">Kategori Aktif</span>
            <span className="stat-number">{categoriesCount}</span>
            <span className="stat-desc">Query groupBy Prisma</span>
          </div>
        </div>
      </div>

      {byCategory.length > 0 && (
        <div className="category-stats-strip" aria-label="Statistik per kategori">
          <span className="stats-strip-title">Distribusi PostgreSQL (`GET /products/stats`):</span>
          <div className="stats-strip-chips">
            {byCategory.map((item) => (
              <span key={item.category} className="stats-chip">
                <strong>{item.category}</strong>: {item.totalProducts} item ({item.totalStock} pcs)
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default StatsSummary;
