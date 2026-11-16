import { useEffect, useState } from 'react';
import { useTranslation } from '../i18n';

const ORIGINS = ['https://crown-cheerleading-events.assoconnect.com', 'https://pay.assoconnect.com'];
const SRC = 'https://crown-cheerleading-events.assoconnect.com/collect/description/766213-t-psoc-2027-tshirt?iframe=1';

export function Boutique() {
  const { t } = useTranslation();
  const [height, setHeight] = useState(800);

  useEffect(() => {
    window.scrollTo(0, 0);
    const onMessage = (e) => {
      if (e.data?.action === 'iframe.height' && ORIGINS.includes(e.origin)) setHeight(e.data.height);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div className="min-h-screen bg-crown-black pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-display font-black text-white mb-10">{t.nav.shop}</h1>
        <iframe
          title={t.nav.shop}
          src={SRC}
          allow="payment"
          width="100%"
          height={height}
          scrolling="no"
          className="border-0 overflow-hidden bg-white rounded-xl"
        />
      </div>
    </div>
  );
}
