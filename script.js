// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar ul');

menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('show');
});

// Smooth scroll for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
        navbar.classList.remove('show');
    });
});

// Form submission alert
document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you for contacting SDASS! We will get back to you soon.');
    e.target.reset();
});