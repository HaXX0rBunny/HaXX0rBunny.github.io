const DETAIL_THEME_STORAGE_KEY = 'portfolio-theme-v2';

function initializeDetailPageChrome() {
    const themeToggle = document.getElementById('themeToggle');
    const languageToggle = document.getElementById('languageToggle');

    const applyTheme = (theme, persist = true) => {
        const nextTheme = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-color-scheme', nextTheme);

        if (persist) {
            try {
                localStorage.setItem(DETAIL_THEME_STORAGE_KEY, nextTheme);
            } catch (error) {
                console.warn('Theme preference save failed:', error);
            }
        }

        if (themeToggle) {
            const isDark = nextTheme === 'dark';
            themeToggle.textContent = window.PortfolioI18n?.t(
                isDark ? 'global.themeToLight' : 'global.themeToDark',
                isDark ? 'Light' : 'Dark'
            );
            themeToggle.setAttribute('aria-label', window.PortfolioI18n?.t(
                isDark ? 'global.themeToLightAria' : 'global.themeToDarkAria',
                isDark ? 'Switch to light theme' : 'Switch to dark theme'
            ));
        }
    };

    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem(DETAIL_THEME_STORAGE_KEY) || 'light';
    } catch (error) {
        console.warn('Theme preference read failed:', error);
    }
    applyTheme(savedTheme, false);

    themeToggle?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-color-scheme');
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });

    if (window.PortfolioI18n) {
        const currentLocale = window.PortfolioI18n.getLocale();
        window.PortfolioI18n.setLocale(currentLocale, { persist: false, force: true });
        window.PortfolioI18n.initializeLocaleToggle('languageToggle');
    }

    document.addEventListener('portfolio-locale-changed', () => {
        applyTheme(document.documentElement.getAttribute('data-color-scheme'), false);
        window.PortfolioI18n?.updateLanguageButton?.(languageToggle);
    });
}

if (!document.body.classList.contains('portfolio')) initializeDetailPageChrome();

document.addEventListener('click', (event) => {
    const button = event.target.closest('.video-poster[data-video-id]');
    if (!button) return;
    const videoId = button.dataset.videoId;
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    frame.title = button.getAttribute('aria-label');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    button.replaceWith(frame);
    frame.focus();
});

// Keep the original image links usable for new tabs and downloads.
function openScreens(frames, index) {
    const t = key => window.PortfolioI18n.t(key);
    const viewer = document.createElement('dialog');
    viewer.className = 'image-reader';
    viewer.setAttribute('aria-label', t('index.enlarge'));
    viewer.innerHTML = `<a target="_blank" rel="noopener noreferrer" aria-label="${t('index.fullSize')}"><img alt=""></a><div>
        <button aria-label="${t('index.previousImage')}">←</button>
        <span aria-live="polite"></span>
        <button aria-label="${t('index.nextImage')}">→</button>
        <button aria-label="${t('modal.close')}" autofocus>×</button></div>`;
    const [prev, next, close] = viewer.querySelectorAll('button');
    prev.hidden = next.hidden = frames.length < 2;
    function show(step) {
        index = (index + step + frames.length) % frames.length;
        const frame = frames[index];
        viewer.querySelector('a').href = frame.src;
        viewer.querySelector('img').src = frame.src;
        viewer.querySelector('img').alt = frame.alt;
        viewer.querySelector('span').textContent = frame.label || frame.alt;
    }
    prev.onclick = () => show(-1);
    next.onclick = () => show(1);
    close.onclick = () => viewer.close();
    viewer.onkeydown = e => {
        if (e.key === 'ArrowLeft') show(-1);
        if (e.key === 'ArrowRight') show(1);
    };
    viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
    viewer.onclose = () => viewer.remove();
    document.body.append(viewer);
    show(0);
    viewer.showModal();
}

const previewParams = new URLSearchParams(location.search);
for (const group of document.querySelectorAll('.frame-picks')) {
    const buttons = group.querySelectorAll('button');
    group.addEventListener('click', event => {
        const selected = event.target.closest('button');
        if (!selected) return;
        for (const button of buttons) {
            button.setAttribute('aria-pressed', String(button === selected));
            document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
        }
    });
    const frame = previewParams.get('view');
    for (const button of buttons) {
        if (button.getAttribute('aria-controls') === frame) button.click();
    }
}

const poses = document.querySelector('.pose-study');
if (poses) {
    const slider = poses.querySelector('input');
    const stage = poses.querySelector('.pose-stage');
    const update = () => {
        stage.style.setProperty('--split', slider.value + '%');
        poses.querySelectorAll('[data-split]').forEach(button => {
            button.setAttribute('aria-pressed', String(slider.value === button.dataset.split));
        });
    };
    slider.addEventListener('input', update);
    poses.addEventListener('click', event => {
        const choice = event.target.closest('button');
        if (!choice) return;
        if (choice.dataset.pose) {
            stage.dataset.pose = choice.dataset.pose;
            poses.querySelectorAll('button[data-pose]').forEach(b => b.setAttribute('aria-pressed', String(b === choice)));
        } else {
            slider.value = choice.dataset.split;
            update();
        }
    });
    const split = previewParams.get('split');
    if (location.hash === '#result' || split !== null) {
        poses.querySelector('button[data-pose="4"]').click();
        if (/^(?:100|[0-9]{1,2})$/.test(split)) slider.value = split;
    }
    update();
}

function openLinkedCase() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('details.reading-case')) target.open = true;
}
openLinkedCase();
window.addEventListener('hashchange', openLinkedCase);

const sectionLinks = [...document.querySelectorAll('main > nav a[href^="#"]')];
if (sectionLinks.length) {
    const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
    const rail = sectionLinks[0].parentElement;
    function centerLink(link) {
        if (rail.scrollWidth > rail.clientWidth) {
            rail.scrollLeft += link.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - link.offsetWidth) / 2;
        }
    }
    rail.addEventListener('focusin', event => {
        if (event.target.matches('a:focus-visible')) centerLink(event.target);
    });
    let previous = -1;
    function trackSection() {
        const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const current = bottom ? sections.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top <= 172);
        if (current === previous) return;
        sectionLinks[previous]?.removeAttribute('aria-current');
        previous = current;
        const link = sectionLinks[current];
        if (!link) return;
        link.setAttribute('aria-current', 'location');
        centerLink(rail.querySelector('a:focus-visible') || link);
    }
    window.addEventListener('scroll', trackSection, {passive:true});
    window.addEventListener('load', trackSection);
    window.addEventListener('resize', trackSection);
}

document.addEventListener('click', event => {
    const link = event.target.closest('.rc-image-link, .lab-runtime-evidence-figure a');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const group = link.closest('.lab-runtime-evidence-figures, .rc-section');
    const items = [...group.querySelectorAll('.rc-image-link, .lab-runtime-evidence-figure a')];
    const unique = [...new Map(items.map(a => [a.href, a])).values()];
    openScreens(unique.map(a => ({
        src: a.href,
        alt: a.querySelector('img').alt,
        label: a.parentElement.querySelector('figcaption strong, figcaption p')?.textContent || a.parentElement.querySelector('figcaption')?.textContent
    })), unique.findIndex(a => a.href === link.href));
});
