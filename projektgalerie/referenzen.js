document.addEventListener('DOMContentLoaded', () => {
    
    // --- PART 1: MOBILE NAVIGATION LOGIC ---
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

    // --- PART 2: AUTOMATIC PROJECTS FILTER LOGIC ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'flex'; 
                } else {
                    if (card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'flex'; 
                    } else {
                        card.style.display = 'none'; 
                    }
                }
            });
        });
    });
});