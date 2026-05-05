const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');
const contactForm = document.getElementById('contact-form');
const contactFormMessage = document.getElementById('contact-form-message');
const modal = document.getElementById('confirmation-modal');
const modalClose = document.getElementById('modal-close');
const modalName = document.getElementById('modal-name');
const modalEmail = document.getElementById('modal-email');
const modalMessage = document.getElementById('modal-message');

function toggleMenu() {
    if (!siteNav || !menuToggle) return;
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
}
if (menuToggle) menuToggle.addEventListener('click', toggleMenu);

function validateEmail(emailValue) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}
function setFieldError(input, errorElement, message) {
    input.classList.add('input-error');
    errorElement.textContent = message;
}
function clearFieldError(input, errorElement) {
    input.classList.remove('input-error');
    errorElement.textContent = '';
}
function openModal(name, email, message) {
    modal.hidden = false;
    modalName.textContent = name;
    modalEmail.textContent = email;
    modalMessage.textContent = message;
    modalClose.focus();
}
function closeModal() {
    modal.hidden = true;
}
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
    modal.addEventListener('click', function (event) {
        if (event.target === modal) closeModal();
    });
}
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && !modal.hidden) closeModal();
});

function validateContactForm() {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const nameError = document.getElementById('contact-name-error');
    const emailError = document.getElementById('contact-email-error');
    const messageError = document.getElementById('contact-message-error');
    let isValid = true;

    clearFieldError(nameInput, nameError);
    clearFieldError(emailInput, emailError);
    clearFieldError(messageInput, messageError);

    if (nameInput.value.trim() === '') {
        setFieldError(nameInput, nameError, 'Please enter your name.');
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(nameInput.value.trim())) {
        setFieldError(nameInput, nameError, 'Name must contain letters only.');
        isValid = false;
    }

    if (emailInput.value.trim() === '') {
        setFieldError(emailInput, emailError, 'Please enter your email address.');
        isValid = false;
    } else if (!validateEmail(emailInput.value.trim())) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
    }

    if (messageInput.value.trim() === '') {
        setFieldError(messageInput, messageError, 'Please enter your message.');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        setFieldError(messageInput, messageError, 'Message must be at least 10 characters long.');
        isValid = false;
    }

    return isValid;
}

function handleContactFormSubmit(event) {
    event.preventDefault();
    if (!validateContactForm()) {
        contactFormMessage.textContent = 'Please correct the highlighted fields before sending your enquiry.';
        contactFormMessage.className = 'form-message error';
        return;
    }

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    contactFormMessage.textContent = 'Thanks, ' + name + '. Your enquiry has been captured successfully.';
    contactFormMessage.className = 'form-message success';
    openModal(name, email, message);
    contactForm.reset();
}
if (contactForm) contactForm.addEventListener('submit', handleContactFormSubmit);
