// components/AdBanner.tsx
import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}

interface AdBannerProps {
  slotId: string;
  format?: string;
  className?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({
  slotId,
  format = 'auto',
  className,
}) => {
  const adRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    if (!window.adsbygoogle) {
      window.adsbygoogle = [];
    }

    try {
      // Prevent duplicate pushes (important in React StrictMode)
      if (adRef.current?.getAttribute('data-adsbygoogle-status')) {
        return;
      }

      window.adsbygoogle.push({});
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  return (
    <div className={className}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-8549341353171109"
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

export default AdBanner;