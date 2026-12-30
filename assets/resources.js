// Resource library: draws the list from resources-data.js, one competition and one type at a time.
// SPhO handouts show first; those defaults are the "checked" radios in resources.html.
// The choice is kept in the address (?competition=SJPO&type=Solution&q=torque) so it can be shared.
(() => {
    const FULL_NAMES = { SJPO: 'Singapore Junior Physics Olympiad', SPhO: 'Singapore Physics Olympiad' };
    const TAGS = { Solution: 'Solutions' };
    const PLURALS = { Handout: 'Handouts', Solution: 'Solutions' };
    const DOWNLOAD = 'M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14';
    const OPEN = 'M7 17 17 7M9 7h8v8';

    const list = document.getElementById('library-list');
    const count = document.getElementById('library-count');
    const clear = document.getElementById('library-clear');
    const others = document.getElementById('library-others');
    const form = document.getElementById('filters');
    const search = document.getElementById('search');
    const resources = window.FIZIKA_RESOURCES;
    const topics = window.FIZIKA_TOPICS || {};

    const el = (tag, props = {}, ...children) => {
        const node = Object.assign(document.createElement(tag), props);
        node.append(...children.filter(Boolean));
        return node;
    };
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

    if (!Array.isArray(resources)) {
        list.append(el('p', { textContent: 'The list didn’t load. Refresh the page, and email us if it still doesn’t appear.' }));
        return;
    }

    // ---- Search: every word typed must start some word in the resource's text ----

    const SKIP = new Set(['a', 'an', 'and', 'of', 'on', 'the', 'in', 'for', 'to']);
    const words = (text) => text.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f'’]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
    const vocabulary = new Set();
    const hits = (term, haystack) => {
        // Short terms like "AC" or "EM" mean that exact word, if anything uses it.
        if (term.length <= 2 && vocabulary.has(term)) return haystack.includes(term);
        const singular = term.length > 3 && term.endsWith('s') ? term.slice(0, -1) : term;
        return haystack.some((word) => word.startsWith(term) || word.startsWith(singular));
    };

    const topicOf = (r) => topics[`${r.competition} ${r.topic}`] || {};
    const aboutOf = (r) => r.about || (r.type === 'Solution'
        ? `Worked solutions to the ${r.topic} problems.`
        : topicOf(r).about || '');

    const index = new Map(resources.map((r) => {
        const { covers = [], also = '', about = '' } = topicOf(r);
        const shown = words([r.topic, r.type, r.competition, FULL_NAMES[r.competition], aboutOf(r)].join(' '));
        return [r, { shown, all: [...shown, ...words([about, also, ...covers].join(' '))] }];
    }));

    index.forEach(({ all }) => all.forEach((word) => vocabulary.add(word)));

    // If the match came from inside the handout, say which sections it was.
    const coversLine = (r, terms) => {
        const hidden = terms.filter((t) => !hits(t, index.get(r).shown));
        const sections = (topicOf(r).covers || []).filter((s) => hidden.some((t) => hits(t, words(s))));
        return sections.length ? `Covers: ${sections.slice(0, 3).join(', ')}` : '';
    };

    // ---- Drawing ----

    const icon = (path) => {
        const holder = document.createElement('template');
        holder.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
        return holder.content.firstChild;
    };

    const rowFor = (r, terms) => {
        const href = r.url || encodeURI(r.file).replace(/#/g, '%23');
        const tag = TAGS[r.type] || r.type;
        // Past exams are already named in full, like "2025 Solutions".
        const name = [r.competition, r.topic, r.type !== 'Past Exams' && tag].filter(Boolean).join(' ');
        const covers = coversLine(r, terms);
        const unsolved = r.type === 'Handout'
            && !resources.some((o) => o.type === 'Solution' && o.competition === r.competition && o.topic === r.topic);

        const title = el('a', { href, target: '_blank', rel: 'noopener', textContent: r.topic });
        title.append(el('span', { className: 'visually-hidden', textContent: ', opens in a new tab' }));

        // The title opens the file to read; the button saves it under a clear name.
        const button = el('a', { className: 'file-button', href }, icon(r.url ? OPEN : DOWNLOAD), r.url ? 'Open' : 'PDF');
        button.setAttribute('aria-label', r.url ? `Open ${name}, in a new tab` : `Download PDF: ${name}`);
        if (r.url) Object.assign(button, { target: '_blank', rel: 'noopener' });
        else button.download = `${name.replace(/\//g, '')}.pdf`;

        const size = r.note || [r.pages && plural(r.pages, 'page'), r.mb && `${r.mb} MB`].filter(Boolean).join(', ');

        return el('li', { className: 'resource' },
            el('p', { className: 'resource__competition', textContent: r.competition }),
            el('div', { className: 'resource__main' },
                el('span', { className: `tag tag--${r.type.toLowerCase().replace(/\W+/g, '-')}`, textContent: tag }),
                el('h3', {}, title),
                el('p', { className: 'resource__about', textContent: aboutOf(r) + (unsolved ? ' Solutions aren’t out yet.' : '') }),
                covers && el('p', { className: 'resource__covers', textContent: covers })),
            el('p', { className: 'resource__size', textContent: size }),
            button);
    };

    const shelfFor = (competition, shown, terms) => el('section', { className: 'shelf' },
        el('h2', { textContent: FULL_NAMES[competition] || competition }),
        el('ul', {}, ...shown.map((r) => rowFor(r, terms))));

    const emptyState = (query, competition, type) => {
        const label = `${competition} ${PLURALS[type] || type}`;
        const action = el('button', { type: 'button', className: 'button', textContent: query ? 'Clear search' : `Show ${competition} Handouts` });
        action.addEventListener('click', () => (query ? clearSearch() : show(competition, 'Handout')));
        return el('div', { className: 'library__empty' },
            el('h2', { textContent: query ? `No results for “${query}”` : 'Nothing here yet' }),
            el('p', { textContent: query
                ? `Nothing in ${label} matches. Check the spelling, or try a broader topic.`
                : `We haven’t added anything under ${label}.` }),
            action);
    };

    // ---- State ----

    const boxes = (name) => [...form.querySelectorAll(`input[name="${name}"]`)];
    const picked = (name) => boxes(name).find((b) => b.checked).value;

    const render = () => {
        const competition = picked('competition');
        const type = picked('type');
        const query = search.value.trim();
        const typed = words(query);
        const meaningful = typed.filter((t) => !SKIP.has(t));
        const terms = meaningful.length ? meaningful : typed;

        const found = resources.filter((r) => !query || (terms.length && terms.every((t) => hits(t, index.get(r).all))));
        const shown = found.filter((r) => r.competition === competition && r.type === type);

        list.replaceChildren(shown.length ? shelfFor(competition, shown, terms) : emptyState(query, competition, type));
        count.textContent = `Showing ${plural(shown.length, 'resource')}`;
        clear.hidden = !query || !shown.length;
        document.dispatchEvent(new Event('library:drawn'));

        // Point to matches in the other competition, or anywhere else if there are none here.
        const elsewhere = new Map();
        if (query) {
            found.filter((r) => (shown.length ? r.type === type && r.competition !== competition : true)).forEach((r) => {
                const key = `${r.competition}|${r.type}`;
                elsewhere.set(key, (elsewhere.get(key) || 0) + 1);
            });
        }
        others.replaceChildren(...[...elsewhere].map(([key, n]) => {
            const [c, t] = key.split('|');
            const button = el('button', { type: 'button', className: 'text-button', textContent: `${n} in ${c} ${PLURALS[t] || t}` });
            button.addEventListener('click', () => show(c, t));
            return button;
        }));
    };

    let saving;
    const save = () => {
        clearTimeout(saving);
        saving = setTimeout(() => {
            const params = new URLSearchParams();
            ['competition', 'type'].forEach((name) => boxes(name)
                .filter((b) => b.checked && !b.defaultChecked)
                .forEach((b) => params.set(name, b.value)));
            if (search.value.trim()) params.set('q', search.value.trim());
            const query = params.toString();
            history.replaceState(null, '', location.pathname + (query ? `?${query}` : ''));
        }, 250);
    };

    const update = () => { render(); save(); };

    function clearSearch() {
        search.value = '';
        update();
        search.focus();
    }

    function show(competition, type) {
        boxes('competition').find((b) => b.value === competition).checked = true;
        const box = boxes('type').find((b) => b.value === type);
        box.checked = true;
        update();
        box.focus();
    }

    form.addEventListener('input', update);
    form.addEventListener('submit', (e) => { e.preventDefault(); search.blur(); });
    clear.addEventListener('click', clearSearch);

    // Start from the address. Links to the old page used #sjpo and #spho, so those still work.
    const params = new URLSearchParams(location.search);
    const wanted = { competition: [...params.getAll('competition'), location.hash.slice(1)], type: params.getAll('type') };
    Object.entries(wanted).forEach(([name, values]) => boxes(name).forEach((box) => {
        if (values.some((v) => v.toLowerCase() === box.value.toLowerCase())) box.checked = true;
    }));
    search.value = params.get('q') || '';
    render();
})();
