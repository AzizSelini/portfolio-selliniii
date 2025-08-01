// ============================================
// PORTFOLIO SCRIPT - CHARGEMENT DYNAMIQUE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    loadPersonalInfo();
    loadSkills();
    loadExperiences();
    loadProjects();
    loadContactInfo();
    initializeEventListeners();
    initializeAnimations();
    handleImageError();
}

// Charger les informations personnelles
function loadPersonalInfo() {
    // Hero section
    document.getElementById('hero-title').textContent = personalInfo.name;
    document.getElementById('hero-subtitle').textContent = personalInfo.title;
    document.getElementById('nav-logo').textContent = personalInfo.name.split(' ')[0] + ' ' + personalInfo.name.split(' ')[1];
    
    // About section
    document.getElementById('about-title').textContent = personalInfo.title;
    
    const aboutDescription = document.getElementById('about-description');
    aboutDescription.innerHTML = '';
    personalInfo.description.forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph;
        aboutDescription.appendChild(p);
    });
    
    // Contact info inline
    const contactInfoInline = document.getElementById('contact-info-inline');
    contactInfoInline.innerHTML = `
        <p><i class="fas fa-envelope"></i> ${personalInfo.email}</p>
        <p><i class="fas fa-phone"></i> ${personalInfo.phone}</p>
        <p><i class="fas fa-map-marker-alt"></i> ${personalInfo.location}</p>
    `;
}

// Charger les compétences
function loadSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = '';
    
    skills.forEach(skillCategory => {
        const skillDiv = document.createElement('div');
        skillDiv.className = 'skill-category fade-in';
        
        const skillList = skillCategory.items.map(item => `<li>${item}</li>`).join('');
        
        skillDiv.innerHTML = `
            <h4><i class="${skillCategory.icon}"></i> ${skillCategory.category}</h4>
            <ul class="skill-list">
                ${skillList}
            </ul>
        `;
        
        skillsGrid.appendChild(skillDiv);
    });
}

// Charger les expériences
function loadExperiences() {
    const timeline = document.getElementById('timeline');
    timeline.innerHTML = '';
    
    experiences.forEach((exp, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item fade-in ${exp.type}`;
        timelineItem.setAttribute('data-type', exp.type);
        
        const descriptionList = exp.description.map(desc => `<li>${desc}</li>`).join('');
        
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-dot"></div>
                <div class="job-title">${exp.title}</div>
                <div class="company">${exp.company}</div>
                <div class="date">${exp.date}</div>
                <div class="experience-type ${exp.type}">${exp.type === 'pro' ? 'Professionnel' : 'Personnel'}</div>
                <div class="job-description">
                    <ul>
                        ${descriptionList}
                    </ul>
                </div>
            </div>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Charger les projets
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    
    projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card fade-in';
        
        const techTags = project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        const projectLink = project.link ? `<a href="${project.link}" class="project-link" target="_blank"><i class="fas fa-external-link-alt"></i> Voir le projet</a>` : '';
        
        projectCard.innerHTML = `
            <div class="project-image">
                <i class="${project.icon}"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="tech-stack">
                    ${techTags}
                </div>
                ${projectLink}
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Charger les informations de contact
function loadContactInfo() {
    const contactItems = document.getElementById('contact-items');
    contactItems.innerHTML = `
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <div>
                <h4>Email</h4>
                <p>${personalInfo.email}</p>
            </div>
        </div>
        
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-phone"></i>
            </div>
            <div>
                <h4>Téléphone</h4>
                <p>${personalInfo.phone}</p>
            </div>
        </div>
        
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fab fa-linkedin"></i>
            </div>
            <div>
                <h4>LinkedIn</h4>
                <p>${personalInfo.linkedin}</p>
            </div>
        </div>
        
        <div class="contact-item">
            <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
            </div>
            <div>
                <h4>Localisation</h4>
                <p>${personalInfo.location}</p>
            </div>
        </div>
    `;
    
    // Social links
    const socialLinks = document.getElementById('social-links');
    socialLinks.innerHTML = `
        <a href="mailto:${personalInfo.email}" class="social-link">
            <i class="fas fa-envelope"></i>
        </a>
        <a href="${personalInfo.linkedinUrl || '#'}" class="social-link" target="_blank">
            <i class="fab fa-linkedin"></i>
        </a>
        <a href="${personalInfo.githubUrl || '#'}" class="social-link" target="_blank">
            <i class="fab fa-github"></i>
        </a>
    `;
}

// Initialiser les event listeners
function initializeEventListeners() {
    // Smooth scrolling pour les liens de navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Menu mobile toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Fermer le menu mobile lors du clic sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
        
        // Parallax effect
        parallaxEffect();
    });

    // Experience filters
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter experiences
            filterExperiences(filter);
        });
    });

    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactForm();
    });

    // Project cards click effect
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1)';
            }, 150);
        });
    });
}

// Initialiser les animations
function initializeAnimations() {
    // Fade in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observer tous les éléments fade-in
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Typing effect pour le titre hero
    setTimeout(() => {
        typeWriter(document.getElementById('hero-title'), personalInfo.name, 80);
    }, 500);

    // Loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Staggered animation pour les éléments hero
        const heroElements = document.querySelectorAll('.hero-content > *');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
    });

    // Create particles
    createParticles();
}

// Gestion d'erreur pour l'image de profil
function handleImageError() {
    const profileImage = document.getElementById('profile-image');
    profileImage.addEventListener('error', function() {
        // Si l'image ne se charge pas, créer un placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'profile-placeholder';
        placeholder.innerHTML = '<i class="fas fa-user"></i>';
        this.parentNode.replaceChild(placeholder, this);
    });
}

// Filtrer les expériences
function filterExperiences(filter) {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    timelineItems.forEach(item => {
        const itemType = item.getAttribute('data-type');
        
        if (filter === 'all' || filter === itemType) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Mettre à jour le lien de navigation actif
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${id}"]`);
        
        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) navLink.classList.add('active');
        }
    });
}

// Effet parallax pour les éléments flottants
function parallaxEffect() {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.floating-element');
    const speed = 0.5;

    parallax.forEach((element, index) => {
        const yPos = -(scrolled * speed * (index + 1) * 0.5);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

// Effet de frappe pour le texte
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Créer des particules flottantes
function createParticles() {
    const hero = document.querySelector('.hero');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
}

// Gérer le formulaire de contact
function handleContactForm() {
    const formData = new FormData(document.getElementById('contactForm'));
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Créer le lien mailto
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`De: ${name} (${email})\n\n${message}`)}`;
    
    // Ouvrir le client email
    window.location.href = mailtoLink;
    
    // Afficher un message de succès
    showNotification('Votre client email va s\'ouvrir avec le message pré-rempli !', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#4caf50' : '#2196f3'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Ajouter au DOM
    document.body.appendChild(notification);
    
    // Animer l'apparition
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Supprimer après 5 secondes
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Ajouter des effets hover avancés
function addAdvancedHoverEffects() {
    // Skill categories
    document.querySelectorAll('.skill-category').forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Timeline items
    document.querySelectorAll('.timeline-content').forEach(content => {
        content.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 15px 35px rgba(102, 126, 234, 0.1)';
        });
        
        content.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Initialiser les effets hover avancés après le chargement du contenu
setTimeout(addAdvancedHoverEffects, 1000);

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    // Recalculer les positions si nécessaire
    if (window.innerWidth <= 768) {
        document.querySelectorAll('.nav-links').forEach(nav => {
            nav.classList.remove('active');
        });
    }
});

// Préchargement des images pour une meilleure performance
function preloadImages() {
    const imageUrls = ['images/profile.jpg'];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Appeler le préchargement
preloadImages();

// Gestion des erreurs globales
window.addEventListener('error', function(e) {
    console.log('Erreur détectée:', e.error);
    // Vous pouvez ajouter ici une gestion d'erreur personnalisée
});

// Animation d'entrée pour les éléments au scroll
function animateOnScroll() {
    const animatedElements = document.querySelectorAll('.fade-in:not(.visible)');
    
    animatedElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Écouter le scroll pour les animations
window.addEventListener('scroll', animateOnScroll);

// Fonction utilitaire pour débouncer les événements
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Optimiser les événements de scroll avec debounce
const optimizedScroll = debounce(function() {
    updateActiveNavLink();
    parallaxEffect();
    animateOnScroll();
}, 10);

window.addEventListener('scroll', optimizedScroll);

// Message de bienvenue dans la console
console.log('%c👋 Bienvenue sur le portfolio de Mohamed Aziz Sellini!', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%cSi vous souhaitez collaborer, n\'hésitez pas à me contacter!', 'color: #764ba2; font-size: 14px;');