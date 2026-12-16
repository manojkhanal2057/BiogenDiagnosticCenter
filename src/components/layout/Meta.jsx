import { useEffect } from "react";
import { useLocation } from "react-router-dom";
export function Meta() {
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const page = pathname.split('/').filter(Boolean).map(x => x.replaceAll('-', ' ')).join(' · ');
    document.title = page ? page.replace(/^./, c => c.toUpperCase()) + ' | Biogen Diagnostic Center' : 'Biogen Diagnostic Center | Laboratory & Diagnostic Care';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('section-visible');
        observer.unobserve(e.target);
      }
    }), {
      threshold: .12
    });
    document.querySelectorAll('main .section,main .home-collect').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
