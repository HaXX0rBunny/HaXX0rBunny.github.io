// One-based cell in the original bake, shown face-on in both panels on reset.
const referenceTile = 184;

customElements.define('atlas-inspector', class extends HTMLElement {
    connectedCallback() {
        if (this.childElementCount) return;
        this.innerHTML = `
            <div class="atlas-views">
                ${['Before','After'].map(key => `<figure>
                    <strong><span data-i18n="index.atlas${key}"></span> <small></small></strong>
                    <div class="atlas-frame" aria-hidden="true"><canvas width="128" height="128"></canvas></div>
                    <figcaption><span data-i18n="index.atlasOccupancy"></span> <b></b></figcaption>
                </figure>`).join('')}
            </div>
            <p data-i18n="index.atlasCompare"></p>
            <div class="atlas-slider">
                <span data-i18n="index.atlasDirection"></span>
                <input data-i18n-attr-aria-label="index.atlasDirection" type="range" min="1" max="256" value="${referenceTile}" disabled>
                <output></output>
            </div>
            <button type="button" data-i18n="index.atlasReset" disabled></button>
            <details>
                <summary data-i18n="index.atlasMap"></summary>
                <div class="atlas-views">
                    <div class="atlas-map"><img alt="" width="320" height="320"></div>
                    <div class="atlas-map"><img alt="" width="320" height="320"></div>
                </div>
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
        const slider = this.querySelector('input');
        const reset = this.querySelector('button');
        const output = this.querySelector('output');
        const maps = this.querySelectorAll('.atlas-map');
        const tile = Number(new URLSearchParams(location.search).get('tile'));
        const initial = Number.isInteger(tile) && tile >= 1 && tile <= 256 ? tile : referenceTile;
        const images = Array.from(this.querySelectorAll('img'));
        try {
            images[0].src = 'Assets/images/gametechlab/evidence/week05-atlas-before-ec931251.png';
            images[1].src = 'Assets/images/gametechlab/evidence/week05-atlas-after-2960b5b.png';
            await Promise.all(images.map(img => img.decode()));
        } catch {
            this.innerHTML = '<p data-i18n="index.atlasError"></p>';
            window.PortfolioI18n.applyStaticI18n(this);
            return;
        }
        const panels = this.querySelectorAll('figure');
        const paint = (index, n) => {
            const x = (n - 1) % 16;
            const y = Math.floor((n - 1) / 16);
            maps[index].style.setProperty('--col', x);
            maps[index].style.setProperty('--row', y);
            const ctx = panels[index].querySelector('canvas').getContext('2d', { willReadFrequently: true });
            ctx.drawImage(images[index], x * 128, y * 128, 128, 128, 0, 0, 128, 128);
            const pixels = ctx.getImageData(0, 0, 128, 128).data;
            let visible = 0;
            for (let i = 0; i < pixels.length; i += 4) {
                if (pixels[i] || pixels[i + 1] || pixels[i + 2]) visible++;
            }
            panels[index].querySelector('small').textContent = '#' + n;
            panels[index].querySelector('b').textContent = (100 * visible / (128 * 128)).toFixed(2) + '%';
        };
        const preview = n => {
            slider.value = n;
            output.value = n + ' / 256';
            paint(1, n);
        };
        paint(0, referenceTile);
        preview(initial);
        const save = () => {
            const url = new URL(location.href);
            url.searchParams.set('tile', slider.value);
            history.replaceState(history.state, '', url);
        };
        slider.disabled = reset.disabled = false;
        slider.addEventListener('input', () => preview(slider.valueAsNumber));
        slider.addEventListener('change', save);
        reset.addEventListener('click', () => {
            preview(referenceTile);
            save();
        });
        maps[1].addEventListener('click', event => {
            const rect = maps[1].getBoundingClientRect();
            const cell = fraction => Math.max(0, Math.min(15, Math.floor(fraction * 16)));
            preview(1 + cell((event.clientX - rect.left) / rect.width) + 16 * cell((event.clientY - rect.top) / rect.height));
            save();
        });
    }
});
