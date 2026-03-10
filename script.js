document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const heroSection = document.getElementById('hero');
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Adjust for fixed navbar height
                const navHeight = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navHeight;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Active State Update
                document.querySelectorAll('.nav-links a').forEach(link => {
                     link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Menu Filtering Logic
    const filterButtons = document.querySelectorAll('.menu-filter');
    const categoryBlocks = document.querySelectorAll('.menu-category-block');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            categoryBlocks.forEach(block => {
                if (filterValue === 'all' || block.getAttribute('data-category') === filterValue) {
                    block.style.display = 'block';
                    // Re-trigger animation
                    block.style.animation = 'none';
                    block.offsetHeight; /* trigger reflow */
                    block.style.animation = 'fadeInUp 0.5s ease-out forwards';
                } else {
                    block.style.display = 'none';
                }
            });
        });
    });
});
