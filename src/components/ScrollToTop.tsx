import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSmoothScroll } from './SmoothScroll';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        scrollTo(target, false);
        return;
      }
    }
    scrollTo(0, true);
  }, [pathname, hash]);

  return null;
}
