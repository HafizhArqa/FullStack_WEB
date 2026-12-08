import { useCallback, useEffect, useState } from 'react';
import {
  ExclamationTriangleIcon,
  LightBulbIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import Navbar from './components/Navbar';
import StatsSummary from './components/StatsSummary';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import { initialProducts } from './data/initialProducts';
import {
  API_BASE_URL,
  createProduct,
  deleteProduct,
  fetchProducts,
  fetchProductStats,
  updateProduct,
} from './services/productApi';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [lowStockOnly, setLowStockOnly] = useState(false);

  const [editingProduct, setEditingProduct] = useState(null);
  const [apiStatus, setApiStatus] = useState('loading');
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const [reloadTick, setReloadTick] = useState(0);

  // Debounce search keyword agar query Prisma WHERE berjalan mulus
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchKeyword);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchKeyword]);

  const refreshCatalog = useCallback(() => {
    setReloadTick((tick) => tick + 1);
  }, []);

  // Ambil daftar produk (dengan query WHERE) dan statistik (count/aggregate/groupBy) dari PostgreSQL
  useEffect(() => {
    let active = true;

    async function syncFromDatabase() {
      try {
        const [productsData, statsData] = await Promise.all([
          fetchProducts({
            category: selectedCategory,
            search: debouncedSearch,
            lowStock: lowStockOnly,
          }),
          fetchProductStats(),
        ]);

        if (!active) return;
        setProducts(productsData);
        setStats(statsData);
        setApiStatus('connected');
        setApiError('');
      } catch (error) {
        if (!active) return;
        setApiStatus('offline');
        setApiError(
          error.message ||
            `Gagal memuat data dari ${API_BASE_URL}. Pastikan backend NestJS berjalan.`,
        );
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    syncFromDatabase();

    return () => {
      active = false;
    };
  }, [selectedCategory, debouncedSearch, lowStockOnly, reloadTick]);

  // CREATE atau UPDATE produk ke PostgreSQL melalui NestJS + Prisma
  const handleSaveProduct = async (payload, editId) => {
    setIsSubmitting(true);
    try {
      const saved = editId
        ? await updateProduct(editId, payload)
        : await createProduct(payload);

      if (editId) {
        setEditingProduct(null);
      }

      refreshCatalog();
      return saved;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Mulai mode Edit
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    const formEl = document.getElementById('product-form-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // DELETE 1 produk dari PostgreSQL
  const handleDeleteProduct = async (productId) => {
    setIsBusy(true);
    setApiError('');
    try {
      await deleteProduct(productId);
      if (editingProduct?.id === productId) {
        setEditingProduct(null);
      }
      refreshCatalog();
    } catch (error) {
      setApiError(error.message || 'Gagal menghapus produk dari database.');
    } finally {
      setIsBusy(false);
    }
  };

  // Seed 7 data sampel awal ke PostgreSQL menggunakan endpoint POST /products
  const handleSeedSampleData = async () => {
    setIsBusy(true);
    setApiError('');
    try {
      for (const item of initialProducts) {
        const { id: _unusedId, ...payload } = item;
        await createProduct(payload);
      }
      setSelectedCategory('Semua');
      setSearchKeyword('');
      setLowStockOnly(false);
      refreshCatalog();
    } catch (error) {
      setApiError(error.message || 'Gagal mengisi data sampel ke PostgreSQL.');
    } finally {
      setIsBusy(false);
    }
  };

  // Kosongkan seluruh produk di PostgreSQL (untuk uji conditional rendering kosong)
  const handleClearAll = async () => {
    setIsBusy(true);
    setApiError('');
    try {
      const allProducts = await fetchProducts();
      await Promise.all(allProducts.map((item) => deleteProduct(item.id)));
      setEditingProduct(null);
      refreshCatalog();
    } catch (error) {
      setApiError(error.message || 'Gagal mengosongkan data database.');
    } finally {
      setIsBusy(false);
    }
  };

  const totalInDatabase = stats?.totalProducts ?? products.length;

  return (
    <div className="app-container">
      {/* 1. Komponen Header / Navbar */}
      <Navbar totalItems={totalInDatabase} apiStatus={apiStatus} />

      {/* Konten Utama */}
      <main className="main-content-layout">
        {/* Banner Hero Pengantar */}
        <section className="hero-banner">
          <div className="hero-badge">
            <span className="hero-pulse"></span>
            <span>Fullstack REST API • PostgreSQL + Prisma ORM</span>
          </div>
          <h2 className="hero-title">
            Katalog Merchandise & Diskografi Artis
          </h2>
          <p className="hero-description">
            Kelola rilisan album fisik (Vinyl, Kaset Analog) dan merchandise resmi{' '}
            <strong>ONE 'O ONES</strong> secara permanen. Terhubung langsung ke{' '}
            <strong>NestJS REST API</strong> + <strong>Prisma ORM</strong> +{' '}
            <strong>PostgreSQL</strong> (data tetap tersimpan walau server di-restart).
          </p>
        </section>

        {/* Peringatan jika backend offline */}
        {apiError && (
          <div className="api-error-banner" role="alert">
            <div className="api-error-content">
              <ExclamationTriangleIcon className="alert-svg-icon" />
              <span>{apiError}</span>
            </div>
            <button
              type="button"
              className="btn btn-outline-cyan"
              onClick={refreshCatalog}
            >
              <ArrowPathIcon className="btn-icon" />
              <span>Coba Lagi</span>
            </button>
          </div>
        )}

        {/* 2. Komponen Ringkasan Statistik (dari GET /products/stats) */}
        <StatsSummary products={products} stats={stats} />

        {/* Layout 2 Kolom untuk Form & Info Singkat */}
        <div className="content-grid">
          {/* 3. Komponen Form Tambah & Edit Data */}
          <div className="form-column">
            <ProductForm
              key={editingProduct ? `edit-${editingProduct.id}` : 'create-product'}
              onSaveProduct={handleSaveProduct}
              editingProduct={editingProduct}
              onCancelEdit={() => setEditingProduct(null)}
              isSubmitting={isSubmitting}
            />
          </div>

          {/* Kolom Informasi Panduan Bab 10 */}
          <aside className="guide-column">
            <div className="guide-card">
              <h3 className="guide-title">
                <LightBulbIcon className="guide-title-icon" />
                <span>Endpoint REST API & Prisma</span>
              </h3>
              <ul className="guide-list">
                <li>
                  <strong>CREATE (POST):</strong> Form di samping mengirim request ke{' '}
                  <code>POST /products</code> lalu disimpan ke tabel <code>products</code>.
                </li>
                <li>
                  <strong>READ + WHERE (GET):</strong> Tab kategori, pencarian, dan toggle stok menipis memanggil{' '}
                  <code>GET /products?category=&amp;search=&amp;lowStock=</code>.
                </li>
                <li>
                  <strong>UPDATE (PATCH):</strong> Klik tombol <em>Edit</em> pada kartu produk untuk memperbarui data lewat{' '}
                  <code>PATCH /products/:id</code>.
                </li>
                <li>
                  <strong>DELETE (DELETE):</strong> Klik tombol <em>Hapus</em> untuk menghapus baris dari PostgreSQL via{' '}
                  <code>DELETE /products/:id</code>.
                </li>
                <li>
                  <strong>STATISTIK LANJUTAN:</strong> Kartu ringkasan atas memanggil{' '}
                  <code>GET /products/stats</code> memakai Prisma <code>count</code>, <code>aggregate</code>, &amp; <code>groupBy</code>.
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* 4 & 5. Komponen Daftar Produk & Kartu Produk */}
        <ProductList
          products={products}
          totalInDatabase={totalInDatabase}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchKeyword={searchKeyword}
          onSearchChange={setSearchKeyword}
          lowStockOnly={lowStockOnly}
          onToggleLowStock={() => setLowStockOnly((prev) => !prev)}
          onEditProduct={handleEditProduct}
          editingProductId={editingProduct?.id}
          onDeleteProduct={handleDeleteProduct}
          onSeedSampleData={handleSeedSampleData}
          onClearAll={handleClearAll}
          onRefresh={refreshCatalog}
          isLoading={isLoading}
          isBusy={isBusy}
        />
      </main>

      {/* 6. Komponen Footer */}
      <Footer />
    </div>
  );
}

export default App;
