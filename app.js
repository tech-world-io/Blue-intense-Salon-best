// --- app.js ---

document.addEventListener('DOMContentLoaded', function() {
    // 1. Get references to the button and the navigation element
    const menuToggle = document.getElementById('menu-toggle-btn');
    const navBar = document.getElementById('main-nav');

    // 2. Add an event listener to the button
    if (menuToggle && navBar) {
        menuToggle.addEventListener('click', function() {
            // Toggles a CSS class called 'open' on the navigation bar.
            navBar.classList.toggle('open');
            
            // You can also change the button text based on the state
            if (navBar.classList.contains('open')) {
                menuToggle.textContent = 'Close';
            } else {
                menuToggle.textContent = 'Menu';
            }
        });
    }

    // 3. Optional: Close the menu when a link is clicked (useful on mobile)
    const navLinks = navBar.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navBar.classList.contains('open')) {
                navBar.classList.remove('open');
                menuToggle.textContent = 'Menu';
            }
        });
    });
});
// --- CAROUSEL FUNCTIONALITY (Added to app.js) ---

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel-slide");
    let dots = document.getElementsByClassName("dot");
    
    // Wrap around from the last slide to the first
    if (n > slides.length) {slideIndex = 1}    
    
    // Wrap around from the first slide to the last
    if (n < 1) {slideIndex = slides.length}
    
    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
        slides[i].classList.remove("active-slide");
    }
    
    // Remove active class from all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    // Show the current slide and mark the active dot
    slides[slideIndex-1].style.display = "block";  
    slides[slideIndex-1].classList.add("active-slide");
    dots[slideIndex-1].className += " active";
}

// Optional: Auto-play the carousel every 5 seconds
function autoPlay() {
  plusSlides(1);
  setTimeout(autoPlay, 5000); // Change image every 5 seconds
}

// Start auto-play (uncomment the line below to activate auto-scroll)
// autoPlay();
// --- FORM VALIDATION FUNCTIONALITY (Added to app.js) ---

// This function should be placed inside the document.addEventListener('DOMContentLoaded', ...) block
// if you choose to keep the existing structure, or just after the other functions.

function validateForm(event) {
    // Prevent the default form submission for now
    event.preventDefault();

    let isValid = true;

    // --- 1. Get Elements ---
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageTextarea = document.getElementById('message');

    // --- 2. Define Helper Functions ---

    // Function to display error
    const displayError = (element, message) => {
        const errorDiv = document.getElementById(element.id + 'Error');
        errorDiv.textContent = message;
        isValid = false;
    };

    // Function to clear error
    const clearError = (element) => {
        const errorDiv = document.getElementById(element.id + 'Error');
        errorDiv.textContent = '';
    };

    // --- 3. Validation Checks ---
    
    // Validate Name (check if empty and minimum length)
    clearError(nameInput);
    if (nameInput.value.trim() === '' || nameInput.value.trim().length < 2) {
        displayError(nameInput, 'Please enter your full name (min 2 characters).');
    }

    // Validate Email (check if empty and matches a basic email pattern)
    clearError(emailInput);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '') {
        displayError(emailInput, 'Email address is required.');
    } else if (!emailPattern.test(emailInput.value.trim())) {
        displayError(emailInput, 'Please enter a valid email address.');
    }

    // Validate Message (check if empty and minimum length)
    clearError(messageTextarea);
    if (messageTextarea.value.trim() === '' || messageTextarea.value.trim().length < 10) {
        displayError(messageTextarea, 'Message must be at least 10 characters long.');
    }
    
    // --- 4. Submission Logic ---

    if (isValid) {
        // If all checks pass, you can now safely submit the form (or use AJAX).
        alert('Thank you for your inquiry! Your message has been sent.');
        form.submit(); // Submit the form to the action URL (submit_form.php)
    }
}

// Attach the validation function to the form submission event
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', validateForm);
    }
    
    // ... all other existing JS (menu toggle, carousel logic) ...
});
// --- SCROLL REVEAL LOGIC ---

function scrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    // Iterate over all elements with the 'reveal' class
    for (let i = 0; i < reveals.length; i++) {
        // Defines where in the viewport the element should activate (20% up from the bottom)
        const windowHeight = window.innerHeight;
        const revealPoint = 150; 

        // Get the top position of the element relative to the viewport
        const revealTop = reveals[i].getBoundingClientRect().top;

        if (revealTop < windowHeight - revealPoint) {
            // Element is visible
            reveals[i].classList.add('active');
        } else {
            // Element is hidden (optional: uncomment to re-hide when scrolling back up)
            // reveals[i].classList.remove('active');
        }
    }
}

// 2. Add Event Listeners
document.addEventListener('DOMContentLoaded', scrollReveal);
window.addEventListener('scroll', scrollReveal);
// --- MOUSE FOLLOWER LOGIC ---
document.addEventListener('mousemove', function(e) {
    const follower = document.getElementById('mouse-follower');
    if (follower) {
        // Move the element based on the cursor position
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    }
});