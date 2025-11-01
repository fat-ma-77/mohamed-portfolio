// ==================== NAVIGATION ==================== 
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Close mobile menu if open
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
        
        // Smooth scroll to section
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ==================== TYPING EFFECT ====================
const typingText = document.querySelector('.typing-text');
const textArray = [
    'Graphic Designer',
    'Creative Thinker',
    'Brand Specialist',
    'Visual Storyteller'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = 150;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect immediately
setTimeout(typeEffect, 100);

// ==================== PORTFOLIO MODAL ====================
const modal = document.getElementById('portfolioModal');
const modalClose = document.querySelector('.modal-close');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const portfolioItems = [
    {
        image: 'mohamed about me/basketball 3-01.jpg',
        title: 'Basketball Event',
        description: 'Professional event poster design for basketball tournament, featuring dynamic layouts and vibrant colors to capture the energy of sports.'
    },
    {
        image: 'mohamed about me/coming soon post-01.jpg',
        title: 'Coming Soon',
        description: 'Social media announcement post with modern design elements, creating anticipation and engagement for upcoming launches.'
    },
    {
        image: 'mohamed about me/demo day 1-20.jpg',
        title: 'Demo Day',
        description: 'Event promotion design for demo day, combining professional aesthetics with clear communication of event details.'
    },
    {
        image: 'mohamed about me/ecommerce deadline-24.jpg',
        title: 'E-commerce Campaign',
        description: 'Deadline announcement design for e-commerce platform, using urgency-driven design principles to drive action.'
    },
    {
        image: 'mohamed about me/financial programe-13.jpg',
        title: 'Financial Program',
        description: 'Professional branding for financial education program, balancing trust and accessibility in visual communication.'
    },
    {
        image: 'mohamed about me/graphic design course 2-21.jpg',
        title: 'Graphic Design Course',
        description: 'Educational content design showcasing course offerings with clean, professional layouts and inspiring visuals.'
    },
    {
        image: 'mohamed about me/HOGAAN LEADERSHIP 4-04.jpg',
        title: 'Hogaan Leadership',
        description: 'Leadership program branding featuring bold typography and strategic use of color to convey authority and inspiration.'
    },
    {
        image: 'mohamed about me/HOGAAN LEADERSHIP COURSE 3-03-03.jpg',
        title: 'Hogaan Leadership Course',
        description: 'Course branding design with consistent visual identity, emphasizing leadership development and professional growth.'
    },
    {
        image: 'mohamed about me/idiris poster-01.jpg',
        title: 'Idiris Campaign',
        description: 'Awareness campaign poster combining impactful messaging with visually striking design elements for maximum reach.'
    },
    {
        image: 'mohamed about me/intrepereneurship-12.jpg',
        title: 'Entrepreneurship Program',
        description: 'Program promotion design inspiring innovation and business development through creative visual storytelling.'
    },
    {
        image: 'mohamed about me/m1.jpg',
        title: 'Design Work 1',
        description: 'Creative graphic design showcasing professional visual communication and strategic design thinking.'
    },
    {
        image: 'mohamed about me/m2.jpg',
        title: 'Design Work 2',
        description: 'Innovative design project demonstrating creative problem-solving and visual storytelling expertise.'
    },
    {
        image: 'mohamed about me/m3.jpg',
        title: 'Design Work 3',
        description: 'Professional design work featuring clean aesthetics and impactful visual communication.'
    },
    {
        image: 'mohamed about me/m4.jpg',
        title: 'Design Work 4',
        description: 'Creative visual design project showcasing strategic thinking and professional design execution.'
    },
    {
        image: 'mohamed about me/m5.jpg',
        title: 'Design Work 5',
        description: 'Innovative graphic design work demonstrating versatility and creative excellence in visual communication.'
    }
];

let currentModalIndex = 0;

function openModal(index) {
    currentModalIndex = index;
    updateModalContent();
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function updateModalContent() {
    const item = portfolioItems[currentModalIndex];
    modalImage.src = item.image;
    modalTitle.textContent = item.title;
    modalDescription.textContent = item.description;
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

prevBtn.addEventListener('click', () => {
    currentModalIndex = (currentModalIndex - 1 + portfolioItems.length) % portfolioItems.length;
    updateModalContent();
});

nextBtn.addEventListener('click', () => {
    currentModalIndex = (currentModalIndex + 1) % portfolioItems.length;
    updateModalContent();
});

// Keyboard navigation for modal
document.addEventListener('keydown', (e) => {
    if (modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeModal();
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        } else if (e.key === 'ArrowRight') {
            nextBtn.click();
        }
    }
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link
    const mailtoLink = `mailto:mohamedabdiwahaabaadan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    contactForm.reset();
    
    // Show success message
    alert('Thank you for your message! Your email client will open to send the message.');
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.001,
    rootMargin: '100px 0px 0px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Use requestAnimationFrame for smoother animations
            requestAnimationFrame(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            });
            observer.unobserve(entry.target); // Stop observing once animated
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Separate handling for portfolio items - optimized for performance
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const otherElements = document.querySelectorAll('.skill-card, .contact-item');
    
    // Portfolio items with faster, instant-ready animation
    portfolioItems.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(5px)';
        el.style.transition = 'opacity 0.15s ease-out, transform 0.15s ease-out';
        el.style.willChange = 'opacity, transform';
        observer.observe(el);
    });
    
    // Other elements with normal animation
    otherElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.3s ease';
        observer.observe(el);
    });
});

// ==================== SMOOTH SCROLL FOR SCROLL INDICATOR ====================
document.querySelector('.scroll-indicator a')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#about').scrollIntoView({
        behavior: 'smooth'
    });
});

