const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navbar = document.getElementById('navbar');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Mbyll menyne ne mobile pasi klikohet nje lidhje
document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth < 640) mobileMenu.classList.add('hidden');
    });
});

window.addEventListener('scroll', () => {
    const classes = ['fixed', 'top-0', 'left-0', 'w-full', 'z-10', 'scrolled-navbar'];
    if (window.scrollY > 100) {
        navbar.classList.add(...classes);
    } else {
        navbar.classList.remove(...classes);
    }
});
