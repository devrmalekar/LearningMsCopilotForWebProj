const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.getElementById('primary-navigation');
const navLinks = document.querySelectorAll('.primary-navigation a[href^="#"]');
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const projectImages = document.querySelectorAll('.project-image');
const contactForm = document.getElementById('contact-form');
const formFields = Array.from(contactForm.querySelectorAll('input, textarea'));

function toggleNavigation() {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('nav-open');
}

function closeNavigation() {
    if (primaryNav.classList.contains('nav-open')) {
        primaryNav.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }
}

function smoothScroll(event) {
    event.preventDefault();
    const targetId = event.currentTarget.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (!targetEl.hasAttribute('tabindex')) {
            targetEl.setAttribute('tabindex', '-1');
        }
        targetEl.focus({ preventScroll: true });
        closeNavigation();
    }
}

function updateFilter(button) {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.toggle('active', btn === button));

    projectCards.forEach((card) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;
        card.hidden = !show;
        card.setAttribute('aria-hidden', String(!show));
    });
}

function openLightbox(imageElement) {
    lightboxImage.src = imageElement.src;
    lightboxImage.alt = imageElement.alt || 'Project preview';
    lightboxCaption.textContent = imageElement.alt || 'Project image preview';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    lightboxClose.focus();
}

function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    lightboxImage.src = '';
    lightboxCaption.textContent = '';
}

function showFieldError(field, message) {
    const error = document.getElementById(`${field.id}-error`);
    if (!error) return;
    field.classList.toggle('input-error', Boolean(message));
    error.textContent = message;
}

function validateField(field) {
    const value = field.value.trim();
    let message = '';

    if (!value) {
        message = 'This field is required.';
    } else if (field.type === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            message = 'Please enter a valid email address.';
        }
    }

    showFieldError(field, message);
    return message === '';
}

if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', toggleNavigation);
}

navLinks.forEach((link) => {
    link.addEventListener('click', smoothScroll);
});

filterButtons.forEach((button) => {
    button.addEventListener('click', () => updateFilter(button));
});

projectImages.forEach((image) => {
    image.addEventListener('click', () => openLightbox(image));
    image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openLightbox(image);
        }
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

lightbox.addEventListener('click', (event) => {
    if (event.target.classList.contains('lightbox-backdrop')) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('open')) {
        closeLightbox();
    }
});

formFields.forEach((field) => {
    field.addEventListener('input', () => validateField(field));
});

contactForm.addEventListener('submit', (event) => {
    const isValid = formFields.every((field) => validateField(field));

    if (!isValid) {
        event.preventDefault();
        const firstInvalid = formFields.find((field) => !validateField(field));
        if (firstInvalid) {
            firstInvalid.focus();
        }
    } else {
        event.preventDefault();
        alert('Your message is ready to send. Thank you!');
        contactForm.reset();
        formFields.forEach((field) => showFieldError(field, ''));
    }
});
