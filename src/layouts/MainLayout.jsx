import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Settings, Phone } from 'lucide-react';
import styles from './MainLayout.module.css';

const MainLayout = () => {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/settings': return 'Settings';
      default: return 'Flowrated';
    }
  };

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <Phone size={24} color="#6366f1" />
          Flowrated
        </div>
        <nav className={styles.nav}>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>
          <NavLink 
            to="/settings" 
            className={({ isActive }) => 
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            <Settings size={20} />
            Settings
          </NavLink>
        </nav>
      </aside>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1 className={styles.title}>{getPageTitle()}</h1>
          <p className={styles.subtitle}>Manage your AI Power Dialer campaigns</p>
        </header>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
