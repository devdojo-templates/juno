/*
    Juno — the only JavaScript on the site.

    Two jobs: reveal a handful of elements as they scroll in, and open the
    mobile menu. Everything else (the row hover, the focus ring, the mark) is
    CSS, so the site works fine if this file never loads.

    Pages change in place: instant navigation swaps <main> and keeps the
    header and footer, so the menu binds once. The reveals go through
    setUp(root) — once on load, and again for each new <main> after
    `instant:navigated`, disconnecting the previous page's observer first.
*/
(function () {
    'use strict';

    /* The observer the current <main> owns, released before the next one is set up. */
    var revealObserver = null;

    /* ── Reveals ─────────────────────────────────────────────────────────
       The layout adds `js` to <html> before first paint, which is what hides
       [data-reveal] in the first place. Without JS nothing is ever hidden.
       Only the opening statement and the two home lists carry the attribute. */
    function startReveals(root) {
        var targets = root.querySelectorAll('[data-reveal]');

        if (!targets.length) {
            return;
        }

        if (!('IntersectionObserver' in window)) {
            targets.forEach(function (el) {
                el.classList.add('is-visible');
            });

            return;
        }

        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                });
            },
            { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
        );

        revealObserver = observer;

        targets.forEach(function (el) {
            /* Anything already on screen at load resolves immediately, so the
               first viewport never waits on a scroll that may never come. */
            if (el.getBoundingClientRect().top < window.innerHeight) {
                el.classList.add('is-visible');

                return;
            }

            observer.observe(el);
        });
    }

    /* ── Mobile menu ─────────────────────────────────────────────────────
       A disclosure panel under the header. Escape and any link close it.
       Returns a handle so a page change can close it too. */
    function startMenu() {
        var toggle = document.querySelector('[data-menu-toggle]');
        var panel = document.querySelector('[data-menu-panel]');

        if (!toggle || !panel) {
            return null;
        }

        function setOpen(open) {
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            panel.toggleAttribute('hidden', !open);
        }

        toggle.addEventListener('click', function () {
            setOpen(toggle.getAttribute('aria-expanded') !== 'true');
        });

        panel.addEventListener('click', function (event) {
            if (event.target.closest('a')) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                setOpen(false);
                toggle.focus();
            }
        });

        return {
            close: function () {
                setOpen(false);
            }
        };
    }

    /* The header's small-screen disclosure is a native <details>: fold it
       when a page change happens from inside it. */
    function closeDisclosures() {
        var open = document.querySelectorAll('header details[open]');

        for (var i = 0; i < open.length; i++) {
            open[i].removeAttribute('open');
        }
    }

    /* Everything that touches the page's own content. `root` is the
       document on first load and the freshly swapped <main> afterwards. */
    function setUp(root) {
        if (revealObserver) {
            revealObserver.disconnect();
            revealObserver = null;
        }

        startReveals(root);
    }

    var menu = startMenu();

    setUp(document);

    document.addEventListener('instant:navigated', function (event) {
        if (menu) {
            menu.close();
        }

        closeDisclosures();
        setUp(event.detail.main);
    });
})();
