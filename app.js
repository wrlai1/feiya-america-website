// app.js
// 1) Scroll-reveal (IntersectionObserver)
// 2) Bilingual toggle (EN / 中文)

function init() {
    // ---------- Scroll reveal ----------
    const supportsIO = "IntersectionObserver" in window;
    const revealEls = Array.from(document.querySelectorAll(".reveal"));

    function revealNow(el) {
        el.classList.add("in");
    }

    if (!supportsIO) {
        revealEls.forEach(revealNow);
    } else {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        revealNow(e.target);
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
        );
        revealEls.forEach((el) => io.observe(el));
    }

    // ---------- Language toggle ----------
    const LS_KEY = "feiya_lang";
    const langBtn = document.getElementById("langToggle");
    const html = document.documentElement;

    function applyLang(lang) {
        const use = lang === "zh" ? "zh" : "en";
        html.setAttribute("lang", use === "zh" ? "zh" : "en");
        html.setAttribute("data-lang", use);

        // Swap any element that provides both translations
        document.querySelectorAll("[data-en][data-zh]").forEach((el) => {
            el.textContent = el.getAttribute(use === "zh" ? "data-zh" : "data-en");
        });

        // Swap placeholders on inputs/textareas
        const phAttr = use === "zh" ? "data-zh-placeholder" : "data-en-placeholder";
        document.querySelectorAll("[" + phAttr + "]").forEach((el) => {
            const val = el.getAttribute(phAttr);
            if (val != null) el.placeholder = val;
        });

        // Update button label
        if (langBtn) langBtn.textContent = use === "zh" ? "EN" : "中文";
        localStorage.setItem(LS_KEY, use);
    }

    // initialize
    const saved = localStorage.getItem(LS_KEY);
    applyLang(saved || "en");

    // click handler with ripple + pop reaction
    if (langBtn) {
        langBtn.addEventListener("click", (e) => {
            // Ripple effect - set position from click (pixels from button edge)
            const rect = langBtn.getBoundingClientRect();
            const rx = e.clientX - rect.left;
            const ry = e.clientY - rect.top;
            langBtn.style.setProperty("--rx", rx + "px");
            langBtn.style.setProperty("--ry", ry + "px");

            // Trigger ripple
            langBtn.classList.remove("ripple");
            void langBtn.offsetWidth;
            langBtn.classList.add("ripple");
            setTimeout(() => langBtn.classList.remove("ripple"), 400);

            // Pop on switch
            langBtn.classList.remove("switched");
            void langBtn.offsetWidth;
            langBtn.classList.add("switched");
            setTimeout(() => langBtn.classList.remove("switched"), 350);

            const cur = html.getAttribute("data-lang") || "en";
            applyLang(cur === "en" ? "zh" : "en");
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}