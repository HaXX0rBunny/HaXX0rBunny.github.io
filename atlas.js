// Each bake stores 16 × 16 views. The tile number in shared links is one-based.
const atlasCenter = 120; // Row 8, column 8, one of the four middle cells.

customElements.define('atlas-inspector', class extends HTMLElement {
    connectedCallback() {
        if (this.childElementCount) return;
        const options = Array.from({ length: 16 }, (_, i) => `<option${i === 7 ? ' selected' : ''}>${i + 1}</option>`).join('');
        this.innerHTML = `
            <div class="atlas-views" aria-live="polite" aria-atomic="true">
                ${['Before','After'].map(key => `<figure>
                    <strong data-i18n="index.atlas${key}"></strong>
                    <div class="atlas-frame" aria-hidden="true"><canvas width="128" height="128"></canvas></div>
                    <figcaption><span data-i18n="index.atlasOccupancy"></span> <b></b></figcaption>
                </figure>`).join('')}
            </div>
            <p data-i18n="index.atlasCompare"></p>
            <div class="atlas-position">
                ${['Row','Column'].map(key => `<label><span data-i18n="index.atlas${key}"></span>
                    <select disabled>${options}</select></label>`).join('')}
                <button type="button" data-i18n="index.atlasCenter" disabled></button>
            </div>
            <details>
                <summary data-i18n="index.atlasMap"></summary>
                <div class="atlas-map"><img alt="" width="320" height="320"></div>
            </details>`;
        window.PortfolioI18n.applyStaticI18n(this);
        this.observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting || !this.isConnected) return;
            this.observer.disconnect();
            this.loadTiles();
        }, { rootMargin: '160px' });
        this.observer.observe(this);
    }

    disconnectedCallback() {
        this.observer?.disconnect();
    }

    async loadTiles() {
        const [row, column] = this.querySelectorAll('select');
        const center = this.querySelector('button');
        const map = this.querySelector('.atlas-map');
        const links = document.querySelectorAll('#skills a[href*="week05/troubleshooting"]');
        const tile = Number(new URLSearchParams(location.search).get('tile'));
        const initial = Number.isInteger(tile) && tile >= 1 && tile <= 256 ? tile : atlasCenter;
        const images = [new Image(), map.querySelector('img')];
        try {
            images[0].src = 'Assets/images/gametechlab/evidence/week05-atlas-before-ec931251.png';
            images[1].src = 'Assets/images/gametechlab/evidence/week05-atlas-after-2960b5b.png';
            await Promise.all(images.map(img => img.decode()));
        } catch {
            this.innerHTML = '<p data-i18n="index.atlasError"></p>';
            window.PortfolioI18n.applyStaticI18n(this);
            return;
        }
        const labels = this.querySelectorAll('b');
        const contexts = Array.from(this.querySelectorAll('canvas'), c => c.getContext('2d', { willReadFrequently: true }));
        const draw = n => {
            row.selectedIndex = Math.floor((n - 1) / 16);
            column.selectedIndex = (n - 1) % 16;
            map.style.setProperty('--row', row.selectedIndex);
            map.style.setProperty('--col', column.selectedIndex);
            links.forEach(link => link.search = '?tile=' + n);
            contexts.forEach((ctx, index) => {
                ctx.drawImage(images[index], column.selectedIndex * 128, row.selectedIndex * 128, 128, 128, 0, 0, 128, 128);
                const pixels = ctx.getImageData(0, 0, 128, 128).data;
                let visible = 0;
                for (let i = 0; i < pixels.length; i += 4) {
                    if (pixels[i] || pixels[i + 1] || pixels[i + 2]) visible++;
                }
                labels[index].textContent = (100 * visible / (128 * 128)).toFixed(2) + '%';
            });
        };
        draw(initial);
        const change = n => {
            draw(n);
            const url = new URL(location.href);
            url.searchParams.set('tile', n);
            history.replaceState(history.state, '', url);
        };
        for (const field of [row, column]) {
            field.disabled = false;
            field.addEventListener('change', () => change(16 * row.selectedIndex + column.selectedIndex + 1));
        }
        center.disabled = false;
        center.addEventListener('click', () => change(atlasCenter));
        map.addEventListener('click', event => {
            const rect = map.getBoundingClientRect();
            const cell = fraction => Math.max(0, Math.min(15, Math.floor(fraction * 16)));
            change(1 + cell((event.clientX - rect.left) / rect.width) + 16 * cell((event.clientY - rect.top) / rect.height));
        });
    }
});
