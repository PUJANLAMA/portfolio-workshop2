// Basic JavaScript for your portfolio website

// Show an alert when the page loads
window.addEventListener('load', () => {
    console.log('Website Loaded Successfully!');
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Simple form validation
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop form from submitting immediately

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    alert('Message sent successfully!');
    this.reset();
});
