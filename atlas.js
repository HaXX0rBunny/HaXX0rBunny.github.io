// One-based, row-major tile numbers match the two saved 16 x 16 bakes.
customElements.define('atlas-inspector', class extends HTMLElement {
    connectedCallback() {
        if (this.childElementCount) return;
        this.innerHTML = `
            <div class="atlas-views" aria-live="polite" aria-atomic="true">
                ${['Before','After'].map(key => `<figure>
                    <strong data-i18n="index.atlas${key}"></strong>
                    <canvas width="128" height="128" aria-hidden="true"></canvas>
                    <figcaption><span data-i18n="index.atlasOccupancy"></span> <b></b></figcaption>
                </figure>`).join('')}
                <p data-i18n="index.atlasCompare"></p>
            </div>
            <label><span data-i18n="index.atlasTile"></span>
                <input type="range" min="1" max="256" value="54" disabled>
                <span class="atlas-count">54 / 256</span>
            </label>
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
        const map = this.querySelector('.atlas-map');
        const range = this.querySelector('input');
        const tile = Number(new URLSearchParams(location.search).get('tile'));
        if (Number.isInteger(tile) && tile >= 1 && tile <= 256) range.value = tile;
        const links = document.querySelectorAll('#skills a[href*="week05/troubleshooting"]');
        const images = [new Image(), map.querySelector('img')];
        const labels = this.querySelectorAll('b');
        const explanation = this.querySelector('.atlas-views p');
        const contexts = Array.from(this.querySelectorAll('canvas'), c => c.getContext('2d', { willReadFrequently: true }));
        const draw = () => {
            const n = range.valueAsNumber - 1;
            const x = n % 16, y = Math.floor(n / 16);
            links.forEach(link => link.search = '?tile=' + range.value);
            map.style.setProperty('--col', x);
            map.style.setProperty('--row', y);
            this.querySelector('.atlas-count').textContent = range.value + ' / 256';
            contexts.forEach((ctx, index) => {
                ctx.drawImage(images[index], x * 128, y * 128, 128, 128, 0, 0, 128, 128);
                const pixels = ctx.getImageData(0, 0, 128, 128).data;
                let visible = 0;
                for (let i = 0; i < pixels.length; i += 4) {
                    if (pixels[i] || pixels[i + 1] || pixels[i + 2]) visible++;
                }
                const coverage = 100 * visible / (128 * 128);
                labels[index].textContent = coverage.toFixed(2) + '%';
                if (index === 0) {
                    const key = !visible ? 'atlasEmpty' : coverage < 5 ? 'atlasSliver' : 'atlasCompare';
                    explanation.dataset.i18n = 'index.' + key;
                    explanation.textContent = window.PortfolioI18n.t(explanation.dataset.i18n);
                }
            });
        };
        try {
            images[0].src = 'Assets/images/gametechlab/evidence/week05-atlas-before-ec931251.png';
            images[1].src = 'Assets/images/gametechlab/evidence/week05-atlas-after-2960b5b.png';
            await Promise.all(images.map(img => img.decode()));
            draw();
        } catch {
            this.innerHTML = '<p data-i18n="index.atlasError"></p>';
            window.PortfolioI18n.applyStaticI18n(this);
            return;
        }
        range.disabled = false;
        range.addEventListener('input', draw);
        range.addEventListener('change', () => {
            if (links.length) return;
            const url = new URL(location.href);
            url.searchParams.set('tile', range.value);
            history.replaceState(history.state, '', url);
        });
        map.addEventListener('click', event => {
            const rect = map.getBoundingClientRect();
            const cell = fraction => Math.min(15, Math.floor(fraction * 16));
            range.value = 1 + cell((event.clientX - rect.left) / rect.width) + 16 * cell((event.clientY - rect.top) / rect.height);
            draw();
            range.dispatchEvent(new Event('change'));
        });
    }
});
