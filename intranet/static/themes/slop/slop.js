/* ==========================================================================
   ✨🚀 IonAI × Slopstrap runtime 🚀✨
   Injects Slopstrap components into Ion's existing pages: ambient orbs, an
   "AI-powered" header, a hero with unverifiable stats, a fake AI prompt bar,
   a startup logo marquee and testimonials from Dr. Sarah Chen.
   Everything here is static markup or textContent; no user data is ever
   written through innerHTML.
   ========================================================================== */

(function () {
    "use strict";

    var EMOJI = ["⚡", "🚀", "✨", "🤖", "💎", "🔥", "🧠", "🌌"];

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function statusPill(text, dot) {
        var pill = el("span", "slop-status");
        pill.appendChild(el("span", "slop-dot slop-dot-" + (dot || "green")));
        pill.appendChild(document.createTextNode(" " + text));
        return pill;
    }

    function hasEmoji(text) {
        return /[\u{1F300}-\u{1FAFF}☀-➿]/u.test(text);
    }

    // 🌌 Page shell: dark grid background + floating blurred orbs.
    function installShell() {
        document.documentElement.setAttribute("data-slop-level", "3");
        document.body.classList.add("slop-body", "slop-grid-bg");

        var orbs = el("div", "slop-orb-layer");
        orbs.setAttribute("aria-hidden", "true");
        ["purple", "cyan", "pink", "emerald"].forEach(function (color) {
            orbs.appendChild(el("div", "slop-orb slop-orb-" + color));
        });
        document.body.insertBefore(orbs, document.body.firstChild);
    }

    // 🧭 Header: "IonAI", a version badge, a status dot connected to nothing.
    function slopifyHeader() {
        var title = document.querySelector(".header .intranet-title h1");
        if (title && !title.querySelector(".slop-serif-emphasis")) {
            title.textContent = "Ion";
            title.appendChild(el("span", "slop-serif-emphasis", "AI"));
            var badge = el("span", "slop-badge slop-badge-ai ion-slop-header-badge", "✨ v2.0");
            title.parentNode.insertBefore(badge, title.nextSibling);
        }

        var search = document.querySelector(".header form.search input[name=q]");
        if (search) {
            search.placeholder = "✨ Ask IonAI anything (it's directory search)";
        }

        var right = document.querySelector(".header .right");
        if (right && !right.querySelector(".slop-status")) {
            right.insertBefore(statusPill("All Systems Operational"), right.firstChild);
        }
    }

    // 🧊 Widgets: emoji prefixes and gratuitous AI badges.
    function slopifyWidgets() {
        document.querySelectorAll(".widget-title").forEach(function (title, idx) {
            var heading = title.querySelector("h2") || title;
            if (heading.dataset.slopped) return;
            heading.dataset.slopped = "1";
            var first = heading.firstChild;
            if (first && first.nodeType === Node.TEXT_NODE && !hasEmoji(heading.textContent)) {
                first.textContent = EMOJI[idx % EMOJI.length] + " " + first.textContent.replace(/^\s+/, "");
            }
            var badges = ["slop-badge-ai", "slop-badge-cyan", "slop-badge-emerald", "slop-badge-amber", "slop-badge-pink"];
            var labels = ["AI", "BETA", "NEW", "10x", "AGENTIC"];
            heading.appendChild(el("span", "slop-badge " + badges[idx % badges.length], labels[idx % labels.length]));
        });
    }

    function statCard(value, label, delta, border) {
        var card = el("div", "slop-card slop-stat-card " + border);
        var v = el("div", "slop-stat-value", value);
        v.setAttribute("data-slop-count", value);
        card.appendChild(v);
        card.appendChild(el("div", "slop-stat-label", label));
        card.appendChild(el("span", "slop-stat-delta", delta));
        return card;
    }

    // ✨ Dashboard: hero, stats, AI prompt bar, logo wall, testimonials.
    function slopifyDashboard() {
        var announcements = document.querySelector(".announcements.primary-content, .announcements");
        if (!announcements || document.querySelector(".ion-slop-hero")) return;

        var hero = el("section", "slop-card slop-card-beam ion-slop-hero");

        var eyebrow = el("div", "slop-row");
        eyebrow.appendChild(el("span", "slop-pill slop-pill-shimmer", "✨ IonAI 2.0 is here: Now with Agentic Eighth Period™ →"));
        eyebrow.appendChild(statusPill("Signups synergizing", "purple"));
        hero.appendChild(eyebrow);

        var h2 = el("h2", "slop-h2");
        h2.appendChild(el("span", "slop-text-gradient", "Your school day, "));
        h2.appendChild(el("span", "slop-serif-emphasis slop-text-gradient-hot", "reimagined"));
        h2.appendChild(document.createTextNode(" ✨"));
        hero.appendChild(h2);

        hero.appendChild(el("p", "slop-lead slop-muted",
            "It's not just an intranet. It's a seamless, AI-native learning orchestration layer that empowers students to " +
            "unlock their full potential, one Eighth Period at a time."));

        var stats = el("div", "ion-slop-stats");
        stats.appendChild(statCard("99.99%", "Unverified Uptime", "▲ +420% MoM", "slop-border-l-purple"));
        stats.appendChild(statCard("10x", "Learning Velocity", "▲ vibes", "slop-border-l-cyan"));
        stats.appendChild(statCard("8", "Periods (Eighth Included)", "▲ +1 YoY", "slop-border-l-emerald"));
        stats.appendChild(statCard("$0", "ARR", "▼ pre-revenue", "slop-border-l-amber"));
        hero.appendChild(stats);

        var form = el("form", "slop-ai-bar");
        form.setAttribute("data-slop-prompt-form", "#ion-slop-ai-output");
        form.appendChild(el("span", null, "✨"));
        var input = el("input");
        input.type = "text";
        input.placeholder = "Ask IonAI anything... (e.g. \"eighth period\")";
        input.setAttribute("aria-label", "Ask IonAI");
        form.appendChild(input);
        var run = el("button", "slop-btn slop-btn-primary slop-btn-sm", "⚡ Run");
        run.type = "submit";
        form.appendChild(run);
        hero.appendChild(form);

        var output = el("p", "slop-mono slop-muted");
        output.id = "ion-slop-ai-output";
        output.style.marginTop = "10px";
        output.style.minHeight = "1.2em";
        hero.appendChild(output);

        announcements.insertBefore(hero, announcements.firstChild);

        var footer = el("section", "slop-card ion-slop-footer");
        footer.appendChild(el("div", "ion-slop-trusted", "Trusted by 50,000+ totally real TJ students"));
        var marquee = el("div");
        marquee.setAttribute("data-slop-marquee", "");
        footer.appendChild(marquee);
        var testimonials = el("div", "slop-mt-3");
        testimonials.setAttribute("data-slop-testimonials", "3");
        footer.appendChild(testimonials);
        announcements.appendChild(footer);
    }

    // 8️⃣ Eighth period: AI-flavored search and a sparkly block title.
    function slopifyEighth() {
        var search = document.querySelector(".eighth-signup .search-wrapper input, .eighth-signup input#activity-search");
        if (search) {
            search.placeholder = "✨ Describe your dream activity and let AI find it...";
        }
        var picker = document.querySelector(".eighth-signup .day-picker");
        if (picker && !document.querySelector(".ion-slop-eighth-pill")) {
            var row = el("div", "slop-row ion-slop-eighth-pill");
            row.style.margin = "0 0 10px";
            row.appendChild(el("span", "slop-pill slop-pill-shimmer", "🤖 Agentic Signup™ (beta): we picked nothing for you, autonomously"));
            row.appendChild(statusPill("Blocks operational", "cyan"));
            picker.parentNode.insertBefore(row, picker);
        }
    }

    // 🔐 Login: pill, status and a much more confident button.
    function slopifyLogin() {
        var center = document.querySelector(".center-wrapper .center .login");
        if (!center || !document.querySelector("input[name=password]") || document.querySelector(".ion-slop-login-extras")) return;

        var extras = el("div", "ion-slop-login-extras");
        extras.appendChild(el("span", "slop-pill slop-pill-shimmer", "✨ Now with 100% more AI →"));
        extras.appendChild(statusPill("All Systems Operational"));
        center.insertBefore(extras, center.firstChild);

        var title = center.querySelector(".title h1");
        if (title && !title.querySelector(".slop-serif-emphasis")) {
            title.textContent = "TJ ";
            title.appendChild(el("span", "slop-serif-emphasis slop-text-gradient-hot", "Intranet"));
            title.appendChild(document.createTextNode(" ✨"));
        }

        var submit = center.querySelector("input[type=submit], button[type=submit]");
        if (submit) {
            if (submit.tagName === "INPUT") submit.value = "✨ Login →";
            else submit.textContent = "✨ Login →";
        }
    }

    // 🎉 A celebratory toast on the dashboard, once per session.
    function insightToast() {
        if (!window.Messenger || !document.querySelector(".ion-slop-hero")) return;
        try {
            if (sessionStorage.getItem("ion-slop-toast")) return;
            sessionStorage.setItem("ion-slop-toast", "1");
        } catch (e) {
            // Private mode: toast every time, which is honestly on brand.
        }
        Messenger().info({
            message: "✨ AI Insight: You are 94% more productive than students who use regular Ion.",
            hideAfter: 6,
        });
    }

    function run() {
        installShell();
        slopifyHeader();
        slopifyWidgets();
        slopifyDashboard();
        slopifyEighth();
        slopifyLogin();
        if (window.Slopstrap) window.Slopstrap.init(); // Hydrate counters, marquee, testimonials, prompt bar.
        window.addEventListener("load", insightToast);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run);
    } else {
        run();
    }
})();
