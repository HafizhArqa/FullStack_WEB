import React from 'react';
import {
  TrashIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  ArchiveBoxXMarkIcon,
  SparklesIcon,
  ExclamationCircleIcon,
} from '@heroicons/react/24/outline';
import ProductCard from './ProductCard';

function ProductList({
  products,
  totalInDatabase,
  selectedCategory,
  onCategoryChange,
  searchKeyword,
  onSearchChange,
  lowStockOnly,
  onToggleLowStock,
  onEditProduct,
  editingProductId,
  onDeleteProduct,
  onSeedSampleData,
  onClearAll,
  onRefresh,
  isLoading,
  isBusy,
}) {
  const categories = ['Semua', 'Vinyl', 'Cassette', 'Apparel', 'Collectible'];
  const hasActiveFilter =
    selectedCategory !== 'Semua' ||
    Boolean(searchKeyword.trim()) ||
    lowStockOnly;

  return (
    <section className="catalog-section" aria-labelledby="catalog-heading">
      {/* Catalog Controls Header */}
      <div className="catalog-header-bar">
        <div>
          <span className="badge-tag">Katalog Database PostgreSQL</span>
          <h2 id="catalog-heading" className="catalog-heading">
            Daftar Rilisan & Merchandise
          </h2>
          <p className="catalog-subheading">
            Menampilkan {products.length} dari {totalInDatabase} produk tersimpan di tabel <code>products</code>
          </p>
        </div>

        {/* Global Catalog Quick Actions */}
        <div className="catalog-quick-actions">
          <button
            type="button"
            className="btn btn-outline-cyan"
            onClick={onRefresh}
            disabled={isLoading || isBusy}
            title="Muat ulang data terbaru dari PostgreSQL"
          >
            <ArrowPathIcon className="btn-icon" />
            <span>Refresh DB</span>
          </button>

          {totalInDatabase === 0 && (
            <button
              type="button"
              className="btn btn-outline-cyan"
              onClick={onSeedSampleData}
              disabled={isLoading || isBusy}
              title="Tambahkan 7 produk sampel ke PostgreSQL"
            >
              <SparklesIcon className="btn-icon" />
              <span>Isi Data Sampel</span>
            </button>
          )}

          {totalInDatabase > 0 && (
            <button
              type="button"
              className="btn btn-outline-danger"
              onClick={onClearAll}
              disabled={isLoading || isBusy}
              title="Hapus semua produk untuk menguji kondisi kosong"
            >
              <TrashIcon className="btn-icon" />
              <span>Kosongkan DB</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar (Query WHERE ke Backend Prisma) */}
      <div className="filter-search-container">
        {/* Category Pills + Low Stock Toggle */}
        <div className="category-tabs" role="tablist" aria-label="Filter Kategori">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              className={`category-tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
          <button
            type="button"
            className={`category-tab-btn tab-low-stock ${lowStockOnly ? 'active-warning' : ''}`}
            onClick={onToggleLowStock}
            title="Filter query Prisma: WHERE stock < 8"
          >
            <ExclamationCircleIcon className="btn-icon-sm" />
            <span>Stok &lt; 8</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="search-box">
          <span className="search-icon">
            <MagnifyingGlassIcon className="search-svg" />
          </span>
          <input
            type="text"
            placeholder="Cari via Prisma WHERE..."
            value={searchKeyword}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
            aria-label="Cari produk"
          />
          {searchKeyword && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => onSearchChange('')}
              title="Hapus pencarian"
            >
              <XMarkIcon className="clear-svg" />
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      {isLoading ? (
        <div className="loading-state-box" role="status">
          <div className="loading-spinner"></div>
          <p>Mengambil data produk dari PostgreSQL melalui NestJS + Prisma...</p>
        </div>
      ) : totalInDatabase === 0 ? (
        <div className="empty-state-box" role="status">
          <div className="empty-state-icon">
            <ArchiveBoxXMarkIcon className="empty-svg" />
          </div>
          <h3 className="empty-state-title">
            Belum ada data Produk Merchandise
          </h3>
          <p className="empty-state-text">
            Tabel <code>products</code> di PostgreSQL saat ini kosong. Tambahkan produk baru melalui formulir di atas atau muat 7 produk sampel ke database.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onSeedSampleData}
            disabled={isBusy}
          >
            <SparklesIcon className="btn-icon" />
            <span>{isBusy ? 'Menyimpan...' : 'Muat Data Sampel ke PostgreSQL'}</span>
          </button>
        </div>
      ) : products.length === 0 && hasActiveFilter ? (
        <div className="empty-filter-box" role="status">
          <div className="empty-filter-icon">
            <MagnifyingGlassIcon className="empty-svg" />
          </div>
          <h3>Tidak ada produk yang cocok</h3>
          <p>
            Query filter tidak menemukan data untuk kategori{' '}
            <strong>{selectedCategory}</strong>
            {searchKeyword ? (
              <>
                {' '}
                dengan kata kunci "<strong>{searchKeyword}</strong>"
              </>
            ) : null}
            {lowStockOnly ? ' (stok < 8)' : ''}.
          </p>
          <button
            type="button"
            className="btn btn-outline-cyan"
            onClick={() => {
              onCategoryChange('Semua');
              onSearchChange('');
              if (lowStockOnly) onToggleLowStock();
            }}
          >
            <ArrowPathIcon className="btn-icon" />
            <span>Reset Filter Pencarian</span>
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={onEditProduct}
              onDelete={onDeleteProduct}
              isEditing={editingProductId === product.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
