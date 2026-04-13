// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse);
            bsCollapse.hide();
        }
    });
});

// Counter animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Intersection Observer for counter animation
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter');
            counters.forEach(counter => animateCounter(counter));
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// Course filter functionality
const filterButtons = document.querySelectorAll('.btn-filter');
const courseCards = document.querySelectorAll('.course-card');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        courseCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Certificate verification
function verifyCertificate() {
    const verifyCode = document.getElementById('verifyCode').value.trim();
    const resultDiv = document.getElementById('verifyResult');
    
    if (!verifyCode) {
        resultDiv.innerHTML = '<div class="alert alert-warning"><i class="fas fa-exclamation-triangle me-2"></i>Por favor ingresa un código de certificado.</div>';
        return;
    }
    
    // Simulated verification (replace with actual API call)
    const validCodes = ['CERT-2026-12345', 'CERT-2026-67890', 'CERT-2026-11111'];
    
    if (validCodes.includes(verifyCode.toUpperCase())) {
        resultDiv.innerHTML = `
            <div class="alert alert-success">
                <i class="fas fa-check-circle me-2"></i>
                <strong>¡Certificado Válido!</strong><br>
                Este certificado pertenece a: <strong>Juan Pérez García</strong><br>
                Curso: Prevención y Combate de Incendios<br>
                Fecha: 15 de Abril, 2026
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div class="alert alert-danger">
                <i class="fas fa-times-circle me-2"></i>
                <strong>Certificado no encontrado</strong><br>
                El código ingresado no corresponde a ningún certificado válido.
            </div>
        `;
    }
}

// Enter key for verification
const verifyCodeInput = document.getElementById('verifyCode');
if (verifyCodeInput) {
    verifyCodeInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            verifyCertificate();
        }
    });
}

// Show certificate modal
function showCertificateModal() {
    const modal = new bootstrap.Modal(document.getElementById('certificateModal'));
    modal.show();
}

// Registration form submission
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            company: document.getElementById('company').value,
            course: document.getElementById('course').value,
            preferredDate: document.getElementById('preferredDate').value,
            comments: document.getElementById('comments').value
        };
        
        // Generate registration code
        const registrationCode = 'REG-2026-' + Math.random().toString(36).substr(2, 5).toUpperCase();
        
        // Here you would normally send data to server
        console.log('Registration data:', formData);
        
        // Save student data to localStorage for dashboard
        localStorage.setItem('studentData', JSON.stringify(formData));
        localStorage.setItem('registrationCode', registrationCode);
        localStorage.setItem('purchaseDate', new Date().toLocaleDateString('es-ES'));
        localStorage.setItem('moduleProgress', JSON.stringify(['in-progress', 'locked', 'locked', 'locked', 'locked', 'locked']));

        // Show success modal
        document.getElementById('registrationCode').textContent = registrationCode;
        const successModal = new bootstrap.Modal(document.getElementById('successModal'));
        successModal.show();
        
        // Add button to go to dashboard in the success modal
        setTimeout(() => {
            const modalBody = document.querySelector('#successModal .modal-body');
            if (!document.getElementById('goToDashboardBtn')) {
                const goBtn = document.createElement('button');
                goBtn.id = 'goToDashboardBtn';
                goBtn.className = 'btn btn-primary btn-lg mt-3';
                goBtn.innerHTML = '<i class="fas fa-arrow-right me-2"></i>Ir al Dashboard';
                goBtn.onclick = function() {
                    window.location.href = 'dashboard.html';
                };
                modalBody.appendChild(goBtn);
            }
        }, 100);

        // Reset form
        registrationForm.reset();
    });
}

// Scroll animations
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
        }
    });
}, { 
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

// Observe elements for animation
document.querySelectorAll('.course-card, .certificate-card, .contact-item').forEach(el => {
    animationObserver.observe(el);
});

// Active navigation link on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Form validation feedback
const formInputs = document.querySelectorAll('#registrationForm .form-control, #registrationForm .form-select');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value) {
            this.classList.add('is-invalid');
            this.classList.remove('is-valid');
        } else if (this.value) {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    });
    
    input.addEventListener('input', function() {
        if (this.classList.contains('is-invalid') && this.value) {
            this.classList.remove('is-invalid');
            this.classList.add('is-valid');
        }
    });
});

// Set minimum date for date picker
const dateInput = document.getElementById('preferredDate');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Loading animation on page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

console.log('SafeIndustrial application loaded successfully!');
