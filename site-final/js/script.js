// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileNav.classList.toggle('show');
        });
    }

    // Process Carousel
    const processSteps = [
        {
            number: '01',
            title: 'Devis rapide',
            description: 'Contactez-nous par téléphone ou via notre formulaire : devis gratuit sous 24h.',
            image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67cef0eb91d376e566030ca9_step-image-01.avif',
            bgClass: 'pink'
        },
        {
            number: '02',
            title: 'Intervention',
            description: 'Nous réalisons un diagnostic précis pour vous apporter une solution adaptée.',
            image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67eb7e0d748513079d84b841_plombier-aucamville-intervention.png',
            bgClass: 'yellow'
        },
        {
            number: '03',
            title: 'Livraison & suivi',
            description: 'Votre projet terminé, nous assurons le suivi et restons disponibles sous 24h en cas de SAV.',
            image: 'https://cdn.prod.website-files.com/67cef0ea91d376e566030b5b/67eb7e0d418c0867fa566fab_chauffagiste-aucamville-launaguet.png',
            bgClass: 'cyan'
        }
    ];

    let currentStep = 0;

    function updateProcess() {
        const step = processSteps[currentStep];
        const processImage = document.getElementById('processImage');
        const stepNumber = document.getElementById('stepNumber');
        const stepTitle = document.getElementById('stepTitle');
        const stepDescription = document.getElementById('stepDescription');
        const indicators = document.querySelectorAll('.indicator');

        if (processImage) processImage.src = step.image;
        if (stepNumber) {
            stepNumber.textContent = step.number;
            stepNumber.className = `step-number ${step.bgClass}`;
        }
        if (stepTitle) stepTitle.textContent = step.title;
        if (stepDescription) stepDescription.textContent = step.description;

        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentStep);
        });
    }

    // Process Navigation
    const prevBtn = document.getElementById('prevStep');
    const nextBtn = document.getElementById('nextStep');

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            currentStep = (currentStep - 1 + processSteps.length) % processSteps.length;
            updateProcess();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            currentStep = (currentStep + 1) % processSteps.length;
            updateProcess();
        });
    }

    // Indicator clicks
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            currentStep = index;
            updateProcess();
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast();
            contactForm.reset();
        });
    }

    // Toast Notification
    function showToast() {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 4000);
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add active class to current page nav link
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // FAQ Functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
});

// Contact form handling
function handleContactSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.service || !data.urgency || !data.city) {
        showToast('Veuillez remplir tous les champs obligatoires.', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showToast('Veuillez entrer une adresse email valide.', 'error');
        return;
    }
    
    // Phone validation (basic French phone number)
    const phoneRegex = /^(?:(?:\+33|0)[1-9](?:[0-9]{8}))$/;
    const cleanPhone = data.phone.replace(/\s/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        showToast('Veuillez entrer un numéro de téléphone valide.', 'error');
        return;
    }
    
    // Simulate form submission
    setTimeout(() => {
        showToast('Votre demande a été envoyée ! Nous vous recontacterons dans les plus brefs délais.', 'success');
        event.target.reset();
    }, 1000);
}

// Toggle cities list visibility
function toggleVilles() {
    const villesList = document.getElementById('villesList');
    const button = event.target;
    
    if (villesList.style.display === 'none' || villesList.style.display === '') {
        villesList.style.display = 'grid';
        button.textContent = 'Masquer les villes';
    } else {
        villesList.style.display = 'none';
        button.textContent = 'Voir toutes les villes';
    }
}