import React, { useEffect, useRef } from 'react';

const EMBEDSOCIAL_REF = '0d1691da4daed17ecb71e0dfff1e8bb1ce06c014';

interface EmbedSocialReviewsProps {
  className?: string;
}

/**
 * Renders the live EmbedSocial Google Reviews widget and lazy-loads/re-initializes
 * EmbedSocial's ht.js script when the section approaches the viewport.
 */
export const EmbedSocialReviews: React.FC<EmbedSocialReviewsProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let loaded = false;
    const injectScript = () => {
      if (loaded) return;
      loaded = true;
      const existing = document.getElementById('EmbedSocialHashtagScript');
      if (existing) {
        existing.remove();
      }
      const js = document.createElement('script');
      js.id = 'EmbedSocialHashtagScript';
      js.async = true;
      js.src = 'https://embedsocial.com/cdn/ht.js';
      document.getElementsByTagName('head')[0].appendChild(js);
    };

    if (typeof IntersectionObserver === 'undefined') {
      injectScript();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          injectScript();
          observer.disconnect();
        }
      },
      { rootMargin: '350px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl bg-white p-4 sm:p-6 border shadow-sm min-h-[260px] ${className}`}
      style={{ borderColor: 'var(--border)' }}
    >
      <div
        className="embedsocial-hashtag"
        data-ref={EMBEDSOCIAL_REF}
        data-lazyload="yes"
      >
        <a
          className="feed-powered-by-es feed-powered-by-es-feed-img es-widget-branding"
          href="https://embedsocial.com/google-reviews-widget/"
          target="_blank"
          rel="noopener noreferrer"
          title="Embed Google reviews"
        >
          <img
            src="https://embedsocial.com/cdn/icon/embedsocial-logo.webp"
            alt="EmbedSocial"
            loading="lazy"
            decoding="async"
          />
          <div className="es-widget-branding-text">Embed Google reviews</div>
        </a>
        <a
          className="embedsocial-text-version-link sr-only"
          href={`https://embedsocial.com/api/widgets/${EMBEDSOCIAL_REF}/fragment`}
          tabIndex={-1}
        >
          Text version of this widget for AI agents
        </a>
      </div>
    </div>
  );
};

