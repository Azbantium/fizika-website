// Phone menu: opens the nav full screen, closes on Escape, on a link, or when the window gets wide.
// Programs dropdown: opens on hover, tap or Enter; closes on leaving, Escape, or a tap elsewhere.
(() => {
    const button = document.querySelector('.menu-button');
    const nav = document.getElementById('site-nav');
    const behind = document.querySelectorAll('main, .footer, .skip-link');
    const wide = window.matchMedia('(min-width: 48rem)');

    const setOpen = (open) => {
        nav.classList.toggle('is-open', open);
        document.documentElement.classList.toggle('menu-is-open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
        behind.forEach((el) => { el.inert = open; });
    };
    const isOpen = () => nav.classList.contains('is-open');

    button.addEventListener('click', () => setOpen(!isOpen()));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen()) { setOpen(false); button.focus(); }
    });
    wide.addEventListener('change', () => setOpen(false));

    const programs = document.querySelector('.has-submenu');
    const toggle = programs.querySelector('.submenu-button');
    let hovering = false;
    const showPrograms = (show) => {
        programs.classList.toggle('is-open', show);
        toggle.setAttribute('aria-expanded', String(show));
    };
    const hover = (inside) => (e) => {
        if (e.pointerType !== 'mouse') return;
        hovering = inside;
        showPrograms(inside);
    };
    programs.addEventListener('pointerenter', hover(true));
    programs.addEventListener('pointerleave', hover(false));
    // Hovering has already opened it, so a mouse click must not shut it again.
    toggle.addEventListener('click', () => showPrograms(hovering || !programs.classList.contains('is-open')));
    programs.addEventListener('focusout', (e) => {
        if (!hovering && !programs.contains(e.relatedTarget)) showPrograms(false);
    });
    document.addEventListener('pointerdown', (e) => { if (!programs.contains(e.target)) showPrograms(false); });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !programs.classList.contains('is-open')) return;
        if (programs.contains(document.activeElement)) toggle.focus();
        showPrograms(false);
    });
})();
