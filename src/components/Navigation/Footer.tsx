import { useState } from 'react';
import { BRAND_LOGO } from '../../lib/brand';
import { showToast } from '../Toaster';

const TOAST_TYPES = ['success', 'error', 'warning', 'info', 'default'] as const;

const Footer = () => {
  const [clickCount, setClickCount] = useState(0);
  const [isPWA] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(display-mode: standalone)').matches
  );

  const handleLogoClick = () => {
    setClickCount((count) => count + 1);
    if (clickCount > 0 && clickCount % 50 === 0) {
      const type = TOAST_TYPES[clickCount % TOAST_TYPES.length];
      showToast(`You clicked ${clickCount} times!`, { type });
    }
  };

  return (
    <div className="footerPageWrapper" data-is-pwa={String(isPWA)}>
      <footer>
        <div
          className="footerBaseContainer"
          data-sub="false"
          aria-label="Footer"
          style={{
            padding: '0.75rem 0 1rem',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '0.4rem',
          }}
        >
          <img
            className="footerLogoImage"
            src={BRAND_LOGO}
            alt="AlfAnime"
            onClick={handleLogoClick}
            style={{ width: '2rem', height: '2rem' }}
          />
          <p className="footerText" style={{ padding: 0 }}>
            &copy; 2026 AlfAnime
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
