document.addEventListener('DOMContentLoaded', () => {

    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1000, once: true, offset: 100 });
    }


    const current = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === current) {
            link.classList.add('active');
        }
    });

  
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

 
    const animateOnLoad = (selector, delay = 100) => {
        document.querySelectorAll(selector).forEach((el, i) => {
            el.style.opacity = 0;
            el.style.transform = 'translateY(30px)';
            setTimeout(() => {
                el.style.transition = '0.6s ease';
                el.style.opacity = 1;
                el.style.transform = 'translateY(0)';
            }, delay * (i + 1));
        });
    };

 
    const body = document.body;

    if (body.classList.contains('home-page')) {
        animateOnLoad('.card');
        animateOnLoad('.gallery-image', 200);
    }

    if (body.classList.contains('occasions-page')) {
        animateOnLoad('.subcard');
    }

    if (body.classList.contains('brand-page')) {
        animateOnLoad('.brand-section');
    }

 
    window.filterItems = (value, selector, dataAttr) => {
        document.querySelectorAll(selector).forEach(item => {
            item.style.display =
                value === 'all' || item.dataset[dataAttr] === value
                    ? 'block'
                    : 'none';
        });
    };

    
    const expandable = selector => {
        document.querySelectorAll(selector).forEach(card => {
            card.addEventListener('click', () => {
                document.querySelectorAll(selector).forEach(c =>
                    c !== card && c.classList.remove('expanded')
                );
                card.classList.toggle('expanded');
            });
        });
    };

    expandable('.occasion-main-card');
    expandable('.brand-main-card');

    
    const orderModal = document.getElementById('orderModal');
    const successModal = document.getElementById('successModal');

    window.openOrderModal = (img, title, price) => {
        if (!orderModal) return;
        orderModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('modalImage').src = img;
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalPrice').textContent = price;
    };

    window.closeOrderModal = () => {
        orderModal?.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.closeSuccessModal = () => {
        successModal?.classList.remove('active');
    };

    window.handleOrderSubmit = e => {
        e.preventDefault();
        closeOrderModal();
        successModal?.classList.add('active');
        document.getElementById('orderForm').reset();
    };


    document.querySelectorAll('.subcard').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const img = card.querySelector('img')?.src || '';
            const title = card.querySelector('h4')?.textContent || 'Card';
            const price = card.querySelector('.price')?.textContent || '';
            openOrderModal(img, title, price);
        });
    });

});
