document.addEventListener('DOMContentLoaded', () => {
    
    const menuBtn = document.getElementById('menu-btn');
    const navbar = document.getElementById('navbar');

    if (menuBtn && navbar) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            navbar.classList.toggle('active');
            
            const icon = menuBtn.querySelector('i');
            if (navbar.classList.contains('active')) {
                icon.className = 'ri-close-line'; 
            } else {
                icon.className = 'ri-menu-line'; 
            }
        });

        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) {
                navbar.classList.remove('active');
                menuBtn.querySelector('i').className = 'ri-menu-line';
            }
        });

        document.querySelectorAll('nav ul li a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('active');
                menuBtn.querySelector('i').className = 'ri-menu-line';
            });
        });
    }

    const counters = document.querySelectorAll('.counter');
    const speed = 60;

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;

                const inc = Math.ceil(target / speed); 

                if (count < target) {
                    counter.innerText = count + inc;
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target + "+";
                }
            };
            updateCount();
        });
    };

    const statsSection = document.querySelector('.stats-section');
    let animated = false;

    window.addEventListener('scroll', () => {
        if (!statsSection) return;
        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.2;

        if (sectionPos < screenPos && !animated) {
            startCounters();
            animated = true;
        }
    });
});