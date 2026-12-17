import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { CampPage } from '../pages/camp/CampPage';
import { UiKitPage } from '../pages/ui-kit/UiKitPage';
import { Button } from '../shared/ui';
import './styles/global.css';

export const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px' }}>
        <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 12, borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/" style={{ fontWeight: 600, color: 'var(--forest-accent)', textDecoration: 'none' }}>Кемпинг (Демо)</Link>
            <Link to="/uikit" style={{ fontWeight: 600, color: 'var(--amber-warm)', textDecoration: 'none' }}>UI-Kit витрина</Link>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? 'Ночной режим' : 'Дневной режим'}
          </Button>
        </nav>

        <Routes>
          <Route path="/" element={<CampPage />} />
          <Route path="/uikit" element={<UiKitPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
