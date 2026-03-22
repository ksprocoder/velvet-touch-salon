document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll
    const navbar = document.querySelector('.navbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });
    }

    // 2. Active Link Highlighting
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if(link.getAttribute('href') === currentPath || (currentPath === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });

    // 3. Smooth Page Transitions logic
    document.querySelectorAll('a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            // If internal `.html` link
            if (href && href.endsWith('.html')) {
                e.preventDefault();
                const main = document.querySelector('main');
                if (main) {
                    main.classList.remove('page-transition');
                    main.classList.add('page-transition-out');
                }
                
                // Navigate after animation completes
                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });

    // 4. Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal-up');
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -30px 0px" };
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    revealElements.forEach(el => revealOnScroll.observe(el));

    // 5. Parallax effect for Hero
    const parallaxBgs = document.querySelectorAll('.parallax-bg');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        requestAnimationFrame(() => {
            parallaxBgs.forEach(bg => {
                let speed = bg.getAttribute('data-speed') || 0.4;
                bg.style.transform = `translateY(${-(scrollY * speed)}px)`;
            });
        });
    });

    // 6. Mobile Menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isFlex = window.getComputedStyle(navLinks).display === 'flex' && navLinks.style.position === 'absolute';
            if (!isFlex) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#ffffff';
                navLinks.style.padding = '30px';
                navLinks.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
            } else {
                navLinks.style.display = '';
            }
        });
    }
});
