document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('navLinks');

    // Toggle button click event
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuBtn.classList.toggle('fa-xmark'); // Cross icon me tabdeel karne k liye (optional)
    });

    // Close menu when clicking outside (ux improvement)
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            menuBtn.classList.remove('fa-xmark');
        }
    });
});