// https://free-casino-chips.com/loader.js
(function () {
    function loadPart(id, url, fallbackHtml) {
        const container = document.getElementById(id);
        if (!container) return;
        fetch(url)
            .then(r => r.text())
            .then(html => {
                container.innerHTML = html;
                container.querySelectorAll('script').forEach(oldScript => {
                    const newScript = document.createElement('script');
                    Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                    newScript.textContent = oldScript.textContent;
                    oldScript.parentNode.replaceChild(newScript, oldScript);
                });
            })
            .catch(() => {
                container.innerHTML = fallbackHtml;
            });
    }

    loadPart('sidebar', 'https://free-casino-chips.com/sidebar.html', "<p style='color:#888;'>Sidebar unavailable</p>");
    loadPart('footer', 'https://free-casino-chips.com/footer.html', "<p style='color:#888;text-align:center;'>Footer unavailable</p>");

    if (!window.__jpGoatLoaded) {
        window.__jpGoatLoaded = true;
        window.goatcounter = {
            no_onload: true,
            path: function (p) { return window.location.hostname + p; }
        };
        const gcScript = document.createElement('script');
        gcScript.setAttribute('data-goatcounter', 'https://jamiespages.goatcounter.com/count');
        gcScript.async = true;
        gcScript.src = '//gc.zgo.at/count.js';
        gcScript.onload = function () {
            if (window.goatcounter && window.goatcounter.count) {
                window.goatcounter.count();
            }
        };
        document.body.appendChild(gcScript);
    }

    if (!window.__fccSeoEnhanced) {
        window.__fccSeoEnhanced = true;
        const url = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
        const title = document.title.trim();
        const desc = document.querySelector('meta[name="description"]')?.content?.trim() || "";

        if (!document.querySelector('script[data-fcc-schema="base"]')) {
            const pathParts = new URL(url).pathname.split("/").filter(Boolean);
            const crumbs = [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://free-casino-chips.com/" }
            ];
            if (pathParts.length > 0) {
                const pageLabel = pathParts[pathParts.length - 1]
                    .replace(/\.html$/i, "")
                    .replace(/[-_]+/g, " ")
                    .replace(/\b\w/g, c => c.toUpperCase());
                crumbs.push({ "@type": "ListItem", "position": 2, "name": pageLabel, "item": url });
            }

            const baseScript = document.createElement("script");
            baseScript.type = "application/ld+json";
            baseScript.setAttribute("data-fcc-schema", "base");
            baseScript.textContent = JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "@id": url + "#webpage",
                        "url": url,
                        "name": title,
                        "description": desc,
                        "isPartOf": { "@id": "https://free-casino-chips.com/#website" }
                    },
                    {
                        "@type": "BreadcrumbList",
                        "itemListElement": crumbs
                    }
                ]
            });
            document.body.appendChild(baseScript);
        }
    }
})();
