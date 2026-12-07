document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Header Scroll Effect
       ========================================================================== */
    const header = document.querySelector('.header');

    const updateHeaderState = () => {
        if (!header) return;
        if (window.scrollY > 40) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    /* ==========================================================================
       Hamburger Menu
       ========================================================================== */
    const hamburger = document.getElementById('js-hamburger');
    const mobileNav = document.getElementById('js-mobile-nav');
    const navLinks = document.querySelectorAll('.js-nav-link');

    const setMenuOpen = (isOpen) => {
        if (!hamburger || !mobileNav) return;
        hamburger.classList.toggle('is-active', isOpen);
        mobileNav.classList.toggle('is-active', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'メニューを閉じる' : 'メニューを開く');
        document.body.classList.toggle('no-scroll', isOpen);
    };

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            const willOpen = !hamburger.classList.contains('is-active');
            setMenuOpen(willOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                setMenuOpen(false);
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('is-active')) {
                setMenuOpen(false);
            }
        });
    }

    /* ==========================================================================
       Smooth Scroll
       ========================================================================== */
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') {
                e.preventDefault();
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: Math.max(0, targetPosition),
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================================================
       Scroll Animation (Fade In)
       ========================================================================== */
    const fadeElements = document.querySelectorAll('.fade-in');

    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -8% 0px',
            threshold: 0
        };

        const fadeObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => {
            fadeObserver.observe(el);
        });
    } else {
        fadeElements.forEach(el => el.classList.add('is-visible'));
    }

});
