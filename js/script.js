// ===== NAVIGATION MENU TOGGLE =====
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(8px, 8px)' : 'none';
            spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -7px)' : 'none';
        });
    }

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (hamburger) {
                hamburger.querySelectorAll('span').forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            }
        });
    });

    // Update active link based on current page
    const currentLocation = location.pathname;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentLocation.includes(href) || (currentLocation === '/' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ===== FORM VALIDATION =====
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    if (phone === '') return true; // Phone is optional
    const phoneRegex = /^[0-9\-\+\(\)\s]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

function validateName(name) {
    return name.trim().length >= 2;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// ===== CONTACT FORM SUBMISSION =====
function handleFormSubmit(event) {
    event.preventDefault();

    // Get form elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const destinationSelect = document.getElementById('destination');
    const travelTypeSelect = document.getElementById('travelType');
    const messageInput = document.getElementById('message');
    const successMessage = document.getElementById('successMessage');
    const form = event.target;

    // Clear previous messages
    document.querySelectorAll('.error-message').forEach(msg => msg.classList.remove('show'));
    successMessage.className = '';
    successMessage.textContent = '';

    // Validate fields
    let isValid = true;

    // Validate name
    if (!validateName(nameInput.value)) {
        document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
        document.getElementById('nameError').classList.add('show');
        isValid = false;
    }

    // Validate email
    if (!validateEmail(emailInput.value)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        document.getElementById('emailError').classList.add('show');
        isValid = false;
    }

    // Validate phone
    if (!validatePhone(phoneInput.value)) {
        document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
        document.getElementById('phoneError').classList.add('show');
        isValid = false;
    }

    // Validate destination
    if (destinationSelect.value === '') {
        document.getElementById('destinationError').textContent = 'Please select a destination';
        document.getElementById('destinationError').classList.add('show');
        isValid = false;
    }

    // Validate travel type
    if (travelTypeSelect.value === '') {
        document.getElementById('travelTypeError').textContent = 'Please select a travel type';
        document.getElementById('travelTypeError').classList.add('show');
        isValid = false;
    }

    // Validate message
    if (!validateMessage(messageInput.value)) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
        document.getElementById('messageError').classList.add('show');
        isValid = false;
    }

    // If all validations pass
    if (isValid) {
        // Simulate form submission
        const formData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            destination: destinationSelect.value,
            travelType: travelTypeSelect.value,
            message: messageInput.value,
            subscribe: document.getElementById('subscribe').checked,
            timestamp: new Date().toISOString()
        };

        console.log('Form submitted:', formData);

        // Display success message
        successMessage.className = 'form-message success';
        successMessage.textContent = '✓ Thank you for contacting us! We\'ll get back to you within 24 hours.';

        // Save to localStorage for demonstration
        let submissions = JSON.parse(localStorage.getItem('travelHubSubmissions')) || [];
        submissions.push(formData);
        localStorage.setItem('travelHubSubmissions', JSON.stringify(submissions));

        // Reset form
        form.reset();

        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Hide message after 5 seconds
        setTimeout(() => {
            successMessage.className = '';
            successMessage.textContent = '';
        }, 5000);
    }
}

// ===== NEWSLETTER FORM SUBMISSION =====
function handleNewsletterSubmit(event) {
    event.preventDefault();

    const emailInput = document.getElementById('newsEmail');
    const newsMessage = document.getElementById('newsMessage');

    // Validate email
    if (!validateEmail(emailInput.value)) {
        newsMessage.className = 'form-message error';
        newsMessage.textContent = '✗ Please enter a valid email address';
        return;
    }

    // Simulate subscription
    const subscriptionData = {
        email: emailInput.value,
        timestamp: new Date().toISOString()
    };

    console.log('Newsletter subscription:', subscriptionData);

    // Save to localStorage
    let subscriptions = JSON.parse(localStorage.getItem('travelHubSubscriptions')) || [];
    subscriptions.push(subscriptionData);
    localStorage.setItem('travelHubSubscriptions', JSON.stringify(subscriptions));

    // Display success message
    newsMessage.className = 'form-message success';
    newsMessage.textContent = '✓ Thank you for subscribing! Check your email for confirmation.';

    // Reset form
    event.target.reset();

    // Hide message after 5 seconds
    setTimeout(() => {
        newsMessage.className = '';
        newsMessage.textContent = '';
    }, 5000);
}

// ===== SCROLL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe destination cards
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Observe about cards
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('#')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// ===== PAGE LOAD ANIMATIONS =====
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===== DISPLAY STORED SUBMISSIONS (for testing) =====
function viewSubmissions() {
    const submissions = JSON.parse(localStorage.getItem('travelHubSubmissions')) || [];
    console.log('Contact Form Submissions:', submissions);
    return submissions;
}

function viewSubscriptions() {
    const subscriptions = JSON.parse(localStorage.getItem('travelHubSubscriptions')) || [];
    console.log('Newsletter Subscriptions:', subscriptions);
    return subscriptions;
}
