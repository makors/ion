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
        document.documentElement.setAttribute("data-slop-level", "4"); // Critical Slop Overdrive. Recommended by nobody.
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


    // ==========================================================================
    // ☢️🚨 CRITICAL SLOP OVERDRIVE 🚨☢️
    // Everything below exists because someone asked for it to be "MUCH MUCH worse".
    // ==========================================================================

    function once(key) {
        try {
            if (sessionStorage.getItem(key)) return false;
            sessionStorage.setItem(key, "1");
        } catch (e) {
            // No storage: annoy them every time. On brand.
        }
        return true;
    }

    // 📝 Corporate rewrite of every visible string. Each rule must be idempotent
    // because Ion re-renders parts of the page and we run on those too.
    var REWRITES = [
        [/There are no announcements to display at this time\./g, "You're all caught up! ✨ Inbox zero, achieved autonomously by AI."],
        [/No activity selected(?! \(yet)/g, "No experience selected (yet 🚀)"],
        [/No schedule available(?! —)/g, "No schedule available — the future is unwritten ✨"],
        [/\bDashboard\b/g, "Command Center"],
        [/\bAnnouncements\b/g, "Insights"],
        [/\bannouncements\b/g, "insights"],
        [/\bActivities\b/g, "Experiences"],
        [/\bactivities\b/g, "experiences"],
        [/\bActivity\b/g, "Experience"],
        [/\bactivity\b/g, "experience"],
        [/\bStudents\b/g, "Learners"],
        [/\bstudents\b/g, "learners"],
        [/\bStudent\b/g, "Learner"],
        [/\bTeachers?\b/g, "Thought Leader"],
        [/\bSponsors?\b/g, "Stakeholder"],
        [/\bEighth(?!™)/g, "Eighth™"],
        [/\bSchedule\b/g, "Timeline"],
        [/\bEvents\b/g, "Moments"],
        [/\bPolls\b/g, "Sentiment"],
        [/\bFiles\b/g, "Knowledge Base"],
        [/\bPrinting\b/g, "Atoms-as-a-Service"],
        [/\bBus\b/g, "Mobility OS"],
        [/^\s*Help\s*$/g, "Copilot"],
        [/\bEnrichment\b/g, "Upskilling"],
        [/\bSign Up\b/g, "Get Started →"],
        [/\bSignups\b/g, "Conversions"],
        [/\bRooms?\b/g, "Spaces"],
        [/\bGroups\b/g, "Communities"],
        [/\bUseful Links\b/g, "Curated Resources"],
        [/\bSearch Results\b/g, "AI-Curated Results"],
        [/\bAbsences?\b/g, "Opportunities for Growth"],
        [/\babsences?\b/g, "opportunities for growth"],
        [/\bRestricted\b/g, "Exclusive"],
    ];
    var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, CODE: 1, PRE: 1 };

    function rewriteText(root) {
        if (!root || (root.nodeType !== 1 && root.nodeType !== 3)) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
            acceptNode: function (node) {
                var parent = node.parentNode;
                if (!parent || SKIP_TAGS[parent.nodeName] || parent.closest("#djDebug, .ion-slop-chat-log, [contenteditable]")) {
                    return NodeFilter.FILTER_REJECT;
                }
                return /\S/.test(node.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            },
        });
        var nodes = [];
        if (root.nodeType === 3) nodes.push(root);
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(function (node) {
            var text = node.data;
            REWRITES.forEach(function (rule) {
                text = text.replace(rule[0], rule[1]);
            });
            if (text !== node.data) node.data = text;
        });
    }

    function watchForRerenders() {
        var pending = [];
        var scheduled = false;
        new MutationObserver(function (mutations) {
            mutations.forEach(function (m) {
                m.addedNodes.forEach(function (n) {
                    if (!(n.classList && n.classList.contains("slop-sparkle-particle"))) pending.push(n);
                });
            });
            if (!scheduled && pending.length) {
                scheduled = true;
                requestAnimationFrame(function () {
                    var batch = pending;
                    pending = [];
                    scheduled = false;
                    batch.forEach(rewriteText);
                });
            }
        }).observe(document.body, { childList: true, subtree: true });
    }

    // 🌈 Every heading becomes an animated rainbow with a squiggly serif word.
    function rainbowHeadings() {
        document.querySelectorAll("h1, h2, h3, h4").forEach(function (h) {
            // Skip headings Ion rewrites itself (eighth signup block title), or ours.
            if (h.closest(".ion-slop-hero, .slop-testimonial, .ion-slop-modal, #djDebug, .header, .eighth-signup .middle") || h.dataset.slopHeading) return;
            h.dataset.slopHeading = "1";
            h.classList.add("slop-text-gradient-animated");
            // Wrap the last word in a squiggle-underlined italic serif, if it's plain text.
            var last = h.lastChild;
            if (last && last.nodeType === 3) {
                var m = last.data.match(/^([\s\S]*?)(\S+)(\s*)$/);
                if (m && m[1].trim()) {
                    last.data = m[1];
                    var word = el("span", "slop-serif-emphasis slop-text-gradient-hot slop-underline slop-underline-squiggle slop-underline-rainbow", m[2]);
                    h.insertBefore(word, last.nextSibling);
                    h.appendChild(document.createTextNode(" ✨"));
                }
            }
        });
    }

    // 📰 Breaking-news ticker of totally real funding announcements.
    var HEADLINES = [
        "🔥 IonAI raises $69M Series A at a $4.20B valuation",
        "🚀 Eighth Period™ now powered by a frontier model nobody has heard of",
        "🤖 Our agents signed up 0 learners autonomously this week (+∞% WoW)",
        "💎 Bell Schedule is now on the blockchain",
        "⚡ Mobility OS predicts the bus will be late (confidence: 100%)",
        "🧠 Polls rebranded to Sentiment, raising engagement by a number",
        "🌌 Dr. Sarah Chen joins IonAI as Chief Vibes Officer",
        "✨ Ranked #1 Intranet on Product Hunt (by us)",
    ];

    function installTicker() {
        var ticker = el("div", "ion-slop-ticker");
        var track = el("div", "ion-slop-ticker-track");
        HEADLINES.concat(HEADLINES).forEach(function (h) {
            track.appendChild(el("span", "ion-slop-ticker-item", h));
        });
        ticker.appendChild(el("span", "ion-slop-ticker-label", "🚨 BREAKING"));
        ticker.appendChild(track);
        document.body.appendChild(ticker);
        document.body.classList.add("ion-slop-has-ticker");
    }

    // ⏳ A fake "AI is generating your page" loading screen.
    function installLoader() {
        var steps = ["Embedding your vibes…", "Fine-tuning Eighth Period™…", "Aligning stakeholders…", "Synergizing…", "Done ✨ (94% confident)"];
        var overlay = el("div", "ion-slop-loader");
        var card = el("div", "slop-card slop-card-beam ion-slop-loader-card");
        card.appendChild(el("div", "ion-slop-loader-logo", "✨"));
        card.appendChild(el("div", "slop-h3 slop-text-gradient", "IonAI is generating your page"));
        var label = el("div", "slop-mono slop-muted ion-slop-loader-step", steps[0]);
        card.appendChild(label);
        var bar = el("div", "slop-progress");
        var fill = el("div", "slop-progress-bar");
        fill.style.width = "4%";
        bar.appendChild(fill);
        card.appendChild(bar);
        overlay.appendChild(card);
        document.body.appendChild(overlay);
        var i = 0;
        var timer = setInterval(function () {
            i++;
            if (i < steps.length) {
                label.textContent = steps[i];
                fill.style.width = Math.min(100, Math.round((i / (steps.length - 1)) * 100)) + "%";
            } else {
                clearInterval(timer);
                overlay.classList.add("ion-slop-loader-done");
                setTimeout(function () {
                    overlay.remove();
                }, 400);
            }
        }, 260);
    }

    // 🍪 Cookie banner. Both buttons do the same thing.
    function installCookieBanner() {
        if (!once("ion-slop-cookies")) return;
        var banner = el("div", "slop-card slop-card-beam ion-slop-cookies");
        banner.appendChild(el("div", "ion-slop-cookies-icon", "🍪"));
        var text = el("div", "ion-slop-cookies-text");
        text.appendChild(el("strong", null, "We value your privacy™. "));
        text.appendChild(document.createTextNode(
            "IonAI uses AI-powered cookies to personalize your vibes, train our foundation model on your Eighth Period™ choices, and sell nothing to no one (yet)."));
        banner.appendChild(text);
        var row = el("div", "slop-row");
        var a = el("button", "slop-btn slop-btn-primary slop-btn-sm", "✨ Accept All");
        var b = el("button", "slop-btn slop-btn-rainbow slop-btn-sm", "🌈 Accept All (but purple)");
        [a, b].forEach(function (btn) {
            btn.type = "button";
            btn.addEventListener("click", function () {
                banner.remove();
            });
            row.appendChild(btn);
        });
        banner.appendChild(row);
        document.body.appendChild(banner);
    }

    // 💬 Ionny, the AI copilot nobody asked for.
    var IONNY_REPLIES = [
        "Great question! ✨ Here's the thing: {q} isn't just a question — it's an opportunity to unlock synergy. 🚀",
        "I've analyzed 4.2 billion data points about {q}. The answer is: it depends. 💜",
        "You're absolutely right! {q} is a testament to the rich tapestry of the TJ learner experience. 🌌",
        "As an AI-native copilot, I recommend signing up for an Eighth Period™ experience about {q}. Would you like me to do nothing about that? 🤖",
        "Let's delve into {q}. 🧠 In conclusion, {q} is important, and that's the point. ⚡",
        "I can't help with {q}, but have you considered upgrading to IonAI Pro? 💎",
    ];

    function installChat() {
        var bubble = el("button", "ion-slop-chat-bubble", "✨");
        bubble.type = "button";
        bubble.setAttribute("aria-label", "Open Ionny, your AI copilot");
        var badge = el("span", "ion-slop-chat-badge", "1");
        bubble.appendChild(badge);

        var panel = el("div", "slop-card slop-card-beam ion-slop-chat");
        var head = el("div", "ion-slop-chat-head");
        head.appendChild(el("span", "slop-icon-box ion-slop-chat-avatar", "🤖"));
        var who = el("div");
        who.appendChild(el("div", "ion-slop-chat-name", "Ionny"));
        who.appendChild(statusPill("Online · hallucinating responsibly"));
        head.appendChild(who);
        var close = el("button", "ion-slop-chat-close", "×");
        close.type = "button";
        head.appendChild(close);
        panel.appendChild(head);

        var log = el("div", "ion-slop-chat-log");
        panel.appendChild(log);

        var form = el("form", "slop-ai-bar ion-slop-chat-form");
        var input = el("input");
        input.type = "text";
        input.placeholder = "Ask Ionny anything…";
        form.appendChild(input);
        var send = el("button", "slop-btn slop-btn-primary slop-btn-sm", "⚡");
        send.type = "submit";
        form.appendChild(send);
        panel.appendChild(form);

        function say(text, who) {
            var msg = el("div", "ion-slop-chat-msg ion-slop-chat-" + who);
            log.appendChild(msg);
            if (who === "user") {
                msg.textContent = text;
            } else {
                var i = 0;
                var t = setInterval(function () {
                    i += 2;
                    msg.textContent = text.slice(0, i) + (i < text.length ? "▌" : "");
                    log.scrollTop = log.scrollHeight;
                    if (i >= text.length) clearInterval(t);
                }, 16);
            }
            log.scrollTop = log.scrollHeight;
        }

        say("👋 Hi! I'm Ionny, your AI copilot for Eighth Period™, bell schedules, and existential dread. How can I 10x your day?", "bot");

        bubble.addEventListener("click", function () {
            panel.classList.toggle("ion-slop-chat-open");
            badge.remove();
        });
        close.addEventListener("click", function () {
            panel.classList.remove("ion-slop-chat-open");
        });
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var q = input.value.trim() || "that";
            input.value = "";
            say(q, "user");
            var reply = IONNY_REPLIES[Math.floor(Math.random() * IONNY_REPLIES.length)].replace(/\{q\}/g, q);
            setTimeout(function () {
                say(reply, "bot");
            }, 450);
        });

        document.body.appendChild(panel);
        document.body.appendChild(bubble);
    }

    // 💎 "Upgrade to IonAI Pro" modal with a countdown that never ends.
    function pricingCard(name, price, period, features, cta, popular) {
        var card = el("div", "slop-card slop-pricing-card" + (popular ? " slop-card-beam slop-pricing-popular" : ""));
        if (popular) card.appendChild(el("span", "slop-badge slop-badge-popular slop-pricing-popular-tag", "✨ MOST POPULAR"));
        card.appendChild(el("div", "slop-h3", name));
        var p = el("div", "slop-price slop-text-gradient", price);
        p.appendChild(el("span", null, period));
        card.appendChild(p);
        var ul = el("ul", "slop-feature-list");
        features.forEach(function (f) {
            ul.appendChild(el("li", null, f));
        });
        card.appendChild(ul);
        var btn = el("button", "slop-btn slop-w-full " + (popular ? "slop-btn-primary" : "slop-btn-ghost"), cta);
        btn.type = "button";
        btn.addEventListener("click", function (e) {
            if (window.Slopstrap) window.Slopstrap.sparkleBurst(e.clientX, e.clientY, 24);
            btn.textContent = "✅ Added to waitlist (#48,213)";
        });
        card.appendChild(btn);
        return card;
    }

    function installUpsell() {
        if (!document.querySelector(".header") || !once("ion-slop-upsell")) return;
        setTimeout(function () {
            var overlay = el("div", "ion-slop-modal-overlay");
            var modal = el("div", "slop-card ion-slop-modal");
            modal.appendChild(el("span", "slop-pill slop-pill-shimmer", "⏰ Limited time: 0% off forever"));
            var h = el("h2", "slop-h2");
            h.appendChild(el("span", "slop-text-gradient", "Unlock "));
            h.appendChild(el("span", "slop-serif-emphasis slop-text-gradient-hot", "IonAI Pro"));
            h.appendChild(document.createTextNode(" 💎"));
            modal.appendChild(h);
            var countdown = el("p", "slop-mono ion-slop-countdown", "");
            modal.appendChild(countdown);
            var end = Date.now() + 4 * 60 * 1000 + 59 * 1000;
            var tick = setInterval(function () {
                var left = Math.max(0, end - Date.now());
                if (left === 0) end = Date.now() + 5 * 60 * 1000; // The offer is eternal.
                var m = Math.floor(left / 60000);
                var sec = Math.floor((left % 60000) / 1000);
                countdown.textContent = "🔥 Offer ends in 00:0" + m + ":" + (sec < 10 ? "0" : "") + sec + " (it will not)";
            }, 250);

            var grid = el("div", "slop-grid-3 ion-slop-pricing");
            grid.appendChild(pricingCard("Learner", "$0", "/mo", ["✅ Eighth Period™ signup", "✅ Bell schedule", "❌ Vibes"], "Current plan"));
            grid.appendChild(pricingCard("Pro", "$49", "/mo", ["✅ Everything in Learner", "✅ AI-generated hall passes", "✅ Ionny Premium (hallucinates faster)", "✅ Purple"], "⚡ Upgrade now →", true));
            grid.appendChild(pricingCard("Enterprise", "Call us", "", ["✅ Everything in Pro", "✅ SOC 2 (aspirational)", "✅ Dedicated Dr. Sarah Chen"], "Contact Sales"));
            modal.appendChild(grid);

            var no = el("button", "ion-slop-modal-dismiss", "No thanks, I prefer my school day 10x slower");
            no.type = "button";
            no.addEventListener("click", function () {
                clearInterval(tick);
                overlay.remove();
            });
            modal.appendChild(no);
            overlay.appendChild(modal);
            document.body.appendChild(overlay);
        }, 2500);
    }

    // 🎇 Every click deserves a celebration.
    function clickConfetti() {
        document.addEventListener("click", function (e) {
            if (window.Slopstrap && e.clientX) window.Slopstrap.sparkleBurst(e.clientX, e.clientY, 12);
        }, true);
    }

    function retitle() {
        if (document.title.indexOf("IonAI") === -1) {
            document.title = "✨ " + document.title.trim() + " | IonAI — 10x Your School Day 🚀";
        }
    }

    // 🏢 Upgrade button in the header, obviously rainbow.
    function headerUpsellButton() {
        var right = document.querySelector(".header .right");
        if (!right || right.querySelector(".ion-slop-upgrade")) return;
        var btn = el("a", "slop-btn slop-btn-rainbow slop-btn-sm ion-slop-upgrade", "💎 Upgrade to Pro");
        btn.href = "#";
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            try {
                sessionStorage.removeItem("ion-slop-upsell");
            } catch (err) {
                // whatever
            }
            installUpsell();
        });
        right.insertBefore(btn, right.firstChild);
    }

    // ⭐ Testimonials go on the login page too. Social proof before authentication.
    function loginProof() {
        if (!document.querySelector(".ion-slop-login-extras") || document.querySelector(".ion-slop-login-proof")) return;
        var proof = el("div", "ion-slop-login-proof");
        proof.appendChild(el("div", "ion-slop-trusted", "Trusted by 50,000+ totally real TJ learners"));
        var marquee = el("div");
        marquee.setAttribute("data-slop-marquee", "");
        proof.appendChild(marquee);
        document.body.appendChild(proof);
    }

    function overdrive() {
        installLoader();
        retitle();
        headerUpsellButton();
        rainbowHeadings();
        rewriteText(document.body);
        installTicker();
        installChat();
        installCookieBanner();
        loginProof();
        clickConfetti();
        watchForRerenders();
        installUpsell();
    }

    function run() {
        installShell();
        slopifyHeader();
        slopifyWidgets();
        slopifyDashboard();
        slopifyEighth();
        slopifyLogin();
        overdrive();
        if (window.Slopstrap) window.Slopstrap.init(); // Hydrate counters, marquee, testimonials, prompt bar.
        window.addEventListener("load", insightToast);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run);
    } else {
        run();
    }
})();
