import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  return (
    <footer className="store-footer">
      <div className="footer-content">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-brand-badge">101</span>
            <div>
              <p className="footer-brand-title">ONE 'O ONES STORE</p>
              <p className="footer-brand-sub">
                Official Artist Merchandise & Audio Discs
              </p>
            </div>
          </div>

          <div className="footer-academic-info">
            <span className="badge-tag">Tugas Perkuliahan</span>
            <p className="academic-title">
              BAB 10 • REST API + POSTGRESQL + ORM (PRISMA)
            </p>
            <p className="academic-sub">
              Fullstack Web: React 19 + NestJS REST API + Prisma ORM + PostgreSQL
            </p>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {CURRENT_YEAR} ONE 'O ONES. Built with React 19, NestJS, Prisma ORM & PostgreSQL.
          </p>
          <div className="footer-tags">
            <span className="footer-tag-item">NestJS REST API</span>
            <span className="footer-tag-item">PostgreSQL</span>
            <span className="footer-tag-item">Prisma ORM</span>
            <span className="footer-tag-item">Full CRUD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
