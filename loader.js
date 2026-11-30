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
})();
