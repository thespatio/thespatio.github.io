// THE SPATIO — Experience page interactions
 document.addEventListener("DOMContentLoaded", function () {
    const menu = document.getElementById("nav");
    document.querySelectorAll("#nav a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (menu && menu.classList.contains("show") && typeof bootstrap !== "undefined") {
                bootstrap.Collapse.getOrCreateInstance(menu, {toggle: false}).hide();
            }
        });
    });
    const button = document.querySelector('.xp-button[href="#achievements"]');
    if (button) button.addEventListener("click", function (event) {
        const target = document.getElementById("achievements");
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
        history.replaceState(null, "", "#achievements");
    });
});
