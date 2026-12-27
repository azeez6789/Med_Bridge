import Workspace from "../pages/Workspace";
import PrototypeNotice from "../components/PrototypeNotice";
import { useApiHealth } from "../hooks/useApiHealth";

export default function MainLayout() {
  const apiHealth = useApiHealth();

  return (
    <div className="app-shell">
      <aside className="sidebar" id="sidebar">
        <a className="brand" href="#" data-view="overview" aria-label="MedBridge home">
          <span className="brand-mark">M</span>
          <span className="brand-copy">
            <strong>MedBridge</strong>
            <small>CARE NETWORK</small>
          </span>
        </a>
        <div className="network-label">REGIONAL NETWORK</div>
        <nav className="primary-nav" id="primaryNav" aria-label="Main navigation" />
        <div className="sidebar-bottom">
          <PrototypeNotice apiStatus={apiHealth} />
          <div className="sidebar-user">
            <span className="avatar">MA</span>
            <span>
              <b>MedBridge Demo</b>
              <small>Regional coordination</small>
            </span>
            <span className="more">···</span>
          </div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <button className="icon-button mobile-menu" id="menuToggle" aria-label="Open navigation">
            ☰
          </button>
          <div className="breadcrumb">
            <span>Network</span>
            <span className="crumb-chevron">/</span>
            <strong id="currentSection">Overview</strong>
          </div>
          <div className="topbar-actions">
            <label className="date-select">
              <span className="sr-only">Date range</span>
              <select id="dateRange">
                <option>Today</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </label>
            <button className="icon-button notification-button" data-view="governance" aria-label="View alerts">
              ♧<span className="notification-count" id="alertCount">3</span>
            </button>
            <span className="topbar-divider" />
            <span className="top-avatar">MA</span>
          </div>
        </header>

        <div className="safety-banner" role="note">
          <span className="safety-icon">!</span>
          <span>
            <strong>DEMO ENVIRONMENT</strong> Synthetic data only. Not for real patient information or clinical decisions.
          </span>
          <button className="banner-close" id="dismissBanner" aria-label="Dismiss demo notice">
            ×
          </button>
        </div>
        <Workspace />
        <footer className="app-footer">
          <span>MedBridge · Phase 1 operational prototype</span>
          <span id="lastUpdated">Demo data · local browser storage</span>
        </footer>
      </div>
      <div className="toast-region" id="toastRegion" aria-live="polite" aria-atomic="true" />
      <div className="modal-backdrop" id="modalBackdrop" hidden>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <div className="modal-heading">
            <div>
              <div className="eyebrow">MEDBRIDGE WORKSPACE</div>
              <h2 id="modalTitle" />
            </div>
            <button className="icon-button" id="modalClose" aria-label="Close dialog">
              ×
            </button>
          </div>
          <div id="modalContent" />
        </section>
      </div>
    </div>
  );
}
