const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
const tabButtons = document.querySelectorAll('.tab-btn');
const catalogCards = document.querySelectorAll('.catalog-card');
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
        siteNav.classList.toggle('open');
    });
}

const revealItems = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.88;
    revealItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < trigger) {
            item.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Catalog tabs for male/female services

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const group = button.dataset.group;

        tabButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        catalogCards.forEach((card) => {
            const isVisible = card.dataset.card === group;
            card.classList.toggle('hidden', !isVisible);
        });
    });
});

// Countdown timer for special offers
const countdownTimer = document.getElementById('countdownTimer');

if (countdownTimer) {
    const deadline = Date.now() + 1000 * 60 * 60 * 6 + 1000 * 60 * 18;

    const updateTimer = () => {
        const remaining = deadline - Date.now();
        if (remaining <= 0) {
            countdownTimer.textContent = 'Offer Expired';
            return;
        }

        const hrs = Math.floor(remaining / 3600000);
        const mins = Math.floor((remaining % 3600000) / 60000);
        const secs = Math.floor((remaining % 60000) / 1000);

        countdownTimer.textContent = [hrs, mins, secs]
            .map((value) => String(value).padStart(2, '0'))
            .join(':');
    };

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Booking form confirmation message
if (bookingForm && formMessage) {
    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(bookingForm);
        const name = formData.get('name') || 'Guest';
        const service = formData.get('service') || 'selected service';

        formMessage.textContent = `Thanks ${name}! Your ${service} booking request has been received. Our team will contact you shortly.`;
        bookingForm.reset();
    });
}
