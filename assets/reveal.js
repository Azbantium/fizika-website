// Fades things in as they are scrolled to. Only things below the screen are ever hidden,
// so if this script fails to load the page simply shows everything.
(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    const TARGETS = `.hero__shelf, .hero__photo, .split > * > *, .collaborators > *, .opening > *,
        .founders > *, .venue > *, .invite > *, .workshop > *, .footer > *, .resource`;

    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        target.classList.add('was-waiting');
        target.classList.remove('is-waiting');
    }), { rootMargin: '0px 0px -40px' });

    const watch = (elements) => {
        const below = [...elements].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        below.forEach((el) => {
            el.classList.add('is-waiting');
            observer.observe(el);
        });
    };

    watch(document.querySelectorAll(TARGETS));
    document.addEventListener('library:drawn', () => watch(document.querySelectorAll('.resource')));
})();
