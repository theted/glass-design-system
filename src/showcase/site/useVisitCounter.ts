import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PIXEL = 'https://visits.sundbergsolutions.se/v.gif?s=glass';

// The page's views so far and the path counted last. Kept outside the hook, so StrictMode's second
// effect run in development is not another view.
let views = 0;
let counted: string | null = null;

/**
 * Counts a view on the shared visit counter, without cookies, for each page opened. Only the first
 * sends document.referrer: it stays the same through client-side navigation, so sending it again
 * would count one referral per page. Views count only on glass.sundbergsolutions.se.
 */
export const useVisitCounter = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname === counted) return;
    counted = pathname;
    views += 1;
    const referrer = views === 1 ? `&r=${encodeURIComponent(document.referrer)}` : '';
    // Chromium fetches an image URL only once per page, so each view needs its own. The counter
    // ignores n.
    new Image().src = `${PIXEL}${referrer}&n=${views}`;
  }, [pathname]);
};
