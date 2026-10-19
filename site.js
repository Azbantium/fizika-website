// Shared site chrome: the header markup plus the theme, mobile-menu and scroll
// behaviours that every page needs.
//
// Each page has <div id="site-header"></div> followed immediately by a <script
// src="./site.js"></script>, so the header is built while the page is still parsing
// and nothing jumps around. To add or rename a nav link, edit navLinks below once.
//
// The theme is NOT applied here -- the small inline script in each page's <head> does
// that before the first paint, so the page never flashes the wrong colours. This file
// only keeps the toggle button in sync with it.

(() => {
    const navLinks = [
        { href: 'olympiads.html', label: 'About Olympiads' },
        { href: 'classes.html', label: 'Classes' },
        { href: 'resources.html', label: 'Resources' },
        { href: 'https://blog.projectfizika.com', label: 'Blog' },
        { href: 'contact.html', label: 'Contact Us' },
    ];

    const navLinkMarkup = navLinks.map(({ href, label }) => `
                <a href="${href}"
                    class="block md:inline-block mr-6 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300 py-2 md:py-0">${label}</a>`).join('');

    const headerMarkup = `
    <header id="header"
        class="text-gray-800 dark:text-gray-300 body-font border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50 transition-all duration-300">
        <div class="absolute inset-0 dark:bg-gray-800/80 backdrop-blur-sm"></div>
        <div
            class="container mx-auto flex flex-wrap px-5 py-3 flex-row items-center justify-between align-center relative">
            <a href="index.html" class="flex title-font font-medium items-center text-gray-800 dark:text-white mb-0">
                <span class="ml-3 text-2xl font-semibold">FIZIKA</span>
            </a>
            <!-- Hamburger Menu Button for small screens -->
            <button id="menu-toggle" type="button"
                class="md:hidden text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7">
                    </path>
                </svg>
            </button>
            <nav id="menu" class="hidden md:ml-auto md:flex flex-wrap items-center text-base justify-center">${navLinkMarkup}

                <button id="theme-toggle" type="button"
                    class="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5">
                    <svg id="theme-toggle-dark-icon" class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                    </svg>
                    <svg id="theme-toggle-light-icon" class="hidden w-5 h-5" fill="currentColor" viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                            fill-rule="evenodd" clip-rule="evenodd"></path>
                    </svg>
                </button>

            </nav>
        </div>
    </header>`;

    document.getElementById('site-header').outerHTML = headerMarkup;

    // Theme toggle
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
    const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

    // Show the icon for the theme you would switch TO, matching whatever the
    // <head> script already applied.
    const showIconsFor = (isDark) => {
        themeToggleLightIcon.classList.toggle('hidden', !isDark);
        themeToggleDarkIcon.classList.toggle('hidden', isDark);
    };

    showIconsFor(document.documentElement.classList.contains('dark'));

    themeToggleBtn.addEventListener('click', () => {
        const isDark = !document.documentElement.classList.contains('dark');
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        showIconsFor(isDark);
    });

    // Hamburger menu
    const menuToggleBtn = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');

    menuToggleBtn.addEventListener('click', () => {
        // First, get the live height of the header
        const headerHeight = document.getElementById('header').offsetHeight;
        // Then, set the top position of the menu to that height
        menu.style.top = `${headerHeight}px`;

        menu.classList.toggle('hidden');
        menu.classList.toggle('absolute');
        menu.classList.toggle('left-0');
        menu.classList.toggle('w-full');
        menu.classList.toggle('text-center');

        menu.classList.toggle('dark:bg-gray-800/80');
        menu.classList.toggle('backdrop-blur-sm');
    });

    // Drop a shadow under the header once the page is scrolled
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            header.classList.add('shadow-lg');
        } else {
            header.classList.remove('shadow-lg');
        }
    });
})();
