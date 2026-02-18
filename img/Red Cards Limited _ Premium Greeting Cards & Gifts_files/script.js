/* ======================================================
   COMPLETE JAVASCRIPT - ALL PAGES SECTION WISE
====================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ======================================================
    // GLOBAL FUNCTIONS - SHARED ACROSS ALL PAGES
    // ======================================================

    // Mobile Menu Toggle
    // Mobile Menu Toggle - REMOVED (Replaced with Bootstrap Toggler)
    // const hamburger = document.querySelector('.hamburger');
    // const navLinks = document.querySelector('.nav-links');

    // if (hamburger && navLinks) {
    //     hamburger.addEventListener('click', function () {
    //         navLinks.classList.toggle('active');
    //         hamburger.innerHTML = navLinks.classList.contains('active') ? '&#10005;' : '&#9776;';
    //     });
    // }

    // AOS Animation Initialization
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });
    }

    // Active Navigation Link
    const currentPath = window.location.pathname;
    const navLinksAll = document.querySelectorAll('.nav-links a');

    navLinksAll.forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    });

    // Scroll to Top Button
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, var(--primary-red), #c3003a);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        font-size: 18px;
    `;

    document.body.appendChild(scrollToTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });



    // Add animations
    const style = document.createElement('style');
    style.textContent = `

        .scroll-to-top:hover {
            transform: translateY(-3px) scale(1.1);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }
    `;
    document.head.appendChild(style);

    // ======================================================
    // HOME PAGE SPECIFIC FUNCTIONS
    // ======================================================
    if (document.body.classList.contains('home-page') || window.location.pathname === '/' || window.location.pathname.includes('index.html')) {

        // Home Page Cards Animation
        const homeCards = document.querySelectorAll('.py-5 .card');

        homeCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';

            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 * (index + 1));
        });

        // Home Page Cards Hover Effects
        homeCards.forEach(card => {
            card.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Hero Section Animation
        const heroContent = document.querySelector('.hero-content');
        const heroImages = document.querySelectorAll('.gallery-image');

        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(50px)';

            setTimeout(() => {
                heroContent.style.transition = 'all 1s ease';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }

        // Animate Gallery Images
        heroImages.forEach((image, index) => {
            image.style.opacity = '0';
            image.style.transform = 'translateY(50px) scale(0.8)';

            setTimeout(() => {
                image.style.transition = 'all 0.8s ease';
                image.style.opacity = '1';
                image.style.transform = 'translateY(0) scale(1)';
            }, 800 + (200 * index));
        });

        // Button Ripple Effect
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            button.addEventListener('click', function (e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;

                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                    transform: scale(0);
                    animation: ripple 0.6s ease-out;
                `;

                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation
        const rippleStyle = document.createElement('style');
        rippleStyle.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyle);

        // Why Us Section Animation
        const featureItems = document.querySelectorAll('.feature-item');

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        featureItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease';
            observer.observe(item);
        });
    }

    // ======================================================
    // OCCASIONS PAGE SPECIFIC FUNCTIONS
    // ======================================================
    if (document.body.classList.contains('occasions-page') || window.location.pathname.includes('occasions.html')) {

        // Smooth Scroll Function for Occasions Button
        window.smoothScrollToOccasions = function (event) {
            event.preventDefault();
            const targetElement = document.getElementById('occasions-container');
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        };

        // Filter Functionality
        window.filterItems = function (type, value) {
            const buttons = document.querySelectorAll('.filter-buttons .btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            if (event && event.target) {
                event.target.classList.add('active');
            }

            const cards = document.querySelectorAll('.card-item');

            if (value === 'all') {
                cards.forEach(card => {
                    card.style.display = 'block';
                });
            } else {
                cards.forEach(card => {
                    if (card.dataset.occasion === value) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }
        };

        // Expandable Cards Functionality
        const occasionCards = document.querySelectorAll('.occasion-main-card');

        occasionCards.forEach(card => {
            const header = card.querySelector('.occasion-header');

            if (header) {
                header.addEventListener('click', function () {
                    occasionCards.forEach(other => {
                        if (other !== card) other.classList.remove('expanded');
                    });

                    card.classList.toggle('expanded');

                    if (card.classList.contains('expanded')) {
                        setTimeout(() => {
                            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 300);
                    }
                });
            }
        });

        // Card Entrance Animations
        const subcards = document.querySelectorAll('.subcard');

        subcards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.9)';

            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 100 * (index + 1));
        });

        // Hero Section Animation
        const heroSection = document.querySelector('.occasions-hero');

        if (heroSection) {
            heroSection.style.opacity = '0';
            heroSection.style.transform = 'translateY(50px)';

            setTimeout(() => {
                heroSection.style.transition = 'all 1s ease';
                heroSection.style.opacity = '1';
                heroSection.style.transform = 'translateY(0)';
            }, 300);
        }
    }

    // ======================================================
    // BRAND PAGE SPECIFIC FUNCTIONS
    // ======================================================
    if (document.body.classList.contains('brand-page') || window.location.pathname.includes('brand.html')) {

        // Smooth Scroll Function for Brands Button
        window.smoothScrollToBrands = function (event) {
            event.preventDefault();
            const targetElement = document.getElementById('brands-container');
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        };

        // Filter Functionality
        window.filterBrand = function (value) {
            const buttons = document.querySelectorAll('.filter-buttons .btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            if (event && event.target) {
                event.target.classList.add('active');
            }

            const sections = document.querySelectorAll('.brand-section');

            if (value === 'all') {
                sections.forEach(section => {
                    section.style.display = 'block';
                });
            } else {
                sections.forEach(section => {
                    if (section.id === value) {
                        section.style.display = 'block';
                    } else {
                        section.style.display = 'none';
                    }
                });
            }
        };

        // Expandable Cards Functionality
        const brandCards = document.querySelectorAll('.brand-main-card');

        brandCards.forEach(card => {
            const header = card.querySelector('.brand-header');

            if (header) {
                header.addEventListener('click', function () {
                    brandCards.forEach(other => {
                        if (other !== card) other.classList.remove('expanded');
                    });

                    card.classList.toggle('expanded');

                    if (card.classList.contains('expanded')) {
                        setTimeout(() => {
                            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                        }, 300);
                    }
                });
            }
        });

        // Hero Section Animation
        const brandHeroSection = document.querySelector('.brands-hero');

        if (brandHeroSection) {
            brandHeroSection.style.opacity = '0';
            brandHeroSection.style.transform = 'translateY(50px)';

            setTimeout(() => {
                brandHeroSection.style.transition = 'all 1s ease';
                brandHeroSection.style.opacity = '1';
                brandHeroSection.style.transform = 'translateY(0)';
            }, 300);
        }

        // Brand Section Animations
        const brandSections = document.querySelectorAll('.brand-section');

        const brandObserverOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const brandObserver = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    brandObserver.unobserve(entry.target);
                }
            });
        }, brandObserverOptions);

        brandSections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.6s ease';
            brandObserver.observe(section);
        });
    }

    // ======================================================
    // UTILITY FUNCTIONS
    // ======================================================

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Smooth scroll to element
    function scrollToElement(element, offset = 100) {
        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
});
