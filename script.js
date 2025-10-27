document.addEventListener('DOMContentLoaded', function() {
    
    // ------------------- FUNGSI NAVIGASI MOBILE (Toggle Menu) -------------------
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    navToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
        // Ganti ikon toggle (hamburger menjadi 'x')
        const icon = this.querySelector('i');
        if (mainNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Tutup menu saat link diklik (khusus mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                navToggle.querySelector('i').classList.remove('fa-times');
                navToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });


    // ------------------- ANIMASI SCROLL (INTERSECTION OBSERVER) -------------------
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Tampilkan saat 20% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Hentikan pengamatan setelah animasi berjalan
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Amati setiap elemen yang perlu dianimasikan
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // Tambahkan efek animasi saat hover pada Product Card
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Animasi kecil pada gambar di dalam kartu
            const img = card.querySelector('img');
            if (img) {
                img.style.transition = 'transform 0.4s ease-out';
                img.style.transform = 'scale(1.03) rotate(-1deg)';
            }
        });

        card.addEventListener('mouseleave', () => {
            const img = card.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

});