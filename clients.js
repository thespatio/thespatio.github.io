// THE SPATIO — Clients page interactions
 document.addEventListener('DOMContentLoaded', function () {
    // Prefer the original-resolution logo; fall back to its published thumbnail.
    document.querySelectorAll('.cl-logo img').forEach(function (image) {
        let triedThumbnail = false;
        function onError() {
            if (!triedThumbnail && image.dataset.fallback) {
                triedThumbnail = true;
                image.src = image.dataset.fallback;
                return;
            }
            // Keep the verified names visible, and link to the official gallery.
            image.hidden = true;
            image.parentElement.querySelector('.cl-missing').hidden = false;
            const section = image.closest('.cl-section');
            const status = section && section.querySelector('.cl-status');
            if (status) status.hidden = false;
        }
        image.addEventListener('error', onError);
        if (image.complete && !image.naturalWidth) onError();
    });
    const menu = document.getElementById('nav');
    document.querySelectorAll('#nav a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (menu && menu.classList.contains('show') && typeof bootstrap !== 'undefined') {
                bootstrap.Collapse.getOrCreateInstance(menu, {toggle:false}).hide();
            }
        });
    });
});
