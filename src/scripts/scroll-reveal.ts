const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const reveal = (element: Element) => {
    observer.unobserve(element);
    element.removeAttribute('data-reveal-pending');
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px' });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    const rect = element.getBoundingClientRect();
    if (!rect.height || rect.top < window.innerHeight) continue;

    element.setAttribute('data-reveal-pending', '');
    observer.observe(element);
  }

  document.addEventListener('focusin', (event) => {
    if (!(event.target instanceof Element)) return;
    const pending = event.target.closest('[data-reveal-pending]');
    if (pending) reveal(pending);
  });

  motionPreference.addEventListener('change', ({ matches }) => {
    if (!matches) return;
    document.querySelectorAll('[data-reveal-pending]').forEach(reveal);
    observer.disconnect();
  });
}
