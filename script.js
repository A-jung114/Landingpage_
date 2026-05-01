document.addEventListener('DOMContentLoaded', () => {
    // Menu toggle for mobile responsiveness
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Smooth scroll for internal links and close mobile menu
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            // Allow default behavior if it's an external link (like en.html)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
            // Close mobile menu if open
            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
        });
    });

    // Handle Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission (no backend)
            
            // Determine language for the alert message
            const isEnglish = window.location.pathname.includes('en.html');
            const message = isEnglish ? "Your inquiry has been submitted successfully." : "문의가 접수되었습니다.";
            
            // Show alert and reset form
            alert(message);
            contactForm.reset();
        });
    }
});
