// Form Validation and Handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('volunteerForm');
    const successMessage = document.getElementById('successMessage');

    // Validate email format
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Validate phone number (optional, but if provided should be valid)
    function isValidPhone(phone) {
        if (phone === '') return true; // Phone is optional
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        return phoneRegex.test(phone) && phone.length >= 10;
    }

    // Clear error message
    function clearError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        field.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    // Show error message
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = message;
        }
    }

    // Real-time validation for name
    document.getElementById('name').addEventListener('blur', function() {
        const value = this.value.trim();
        if (value === '') {
            showError('name', 'Name is required');
        } else if (value.length < 2) {
            showError('name', 'Name must be at least 2 characters');
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
            showError('name', 'Name should only contain letters and spaces');
        } else {
            clearError('name');
        }
    });

    // Real-time validation for email
    document.getElementById('email').addEventListener('blur', function() {
        const value = this.value.trim();
        if (value === '') {
            showError('email', 'Email is required');
        } else if (!isValidEmail(value)) {
            showError('email', 'Please enter a valid email address (e.g., name@example.com)');
        } else {
            clearError('email');
        }
    });

    // Real-time validation for phone
    document.getElementById('phone').addEventListener('blur', function() {
        const value = this.value.trim();
        if (value !== '' && !isValidPhone(value)) {
            showError('phone', 'Please enter a valid phone number');
        } else {
            clearError('phone');
        }
    });

    // Real-time validation for skills
    document.getElementById('skills').addEventListener('blur', function() {
        const value = this.value.trim();
        if (value === '') {
            showError('skills', 'Please tell us about your skills and experience');
        } else if (value.length < 10) {
            showError('skills', 'Please provide more detail (at least 10 characters)');
        } else {
            clearError('skills');
        }
    });

    // Real-time validation for message
    document.getElementById('message').addEventListener('blur', function() {
        const value = this.value.trim();
        if (value === '') {
            showError('message', 'Message is required');
        } else if (value.length < 10) {
            showError('message', 'Please provide more detail (at least 10 characters)');
        } else {
            clearError('message');
        }
    });

    // Real-time validation for terms checkbox
    document.getElementById('terms').addEventListener('change', function() {
        if (!this.checked) {
            showError('terms', 'You must agree to be contacted');
        } else {
            clearError('terms');
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const skills = document.getElementById('skills').value.trim();
        const message = document.getElementById('message').value.trim();
        const terms = document.getElementById('terms').checked;

        // Reset all errors
        clearError('name');
        clearError('email');
        clearError('phone');
        clearError('skills');
        clearError('message');
        clearError('terms');

        let isValid = true;

        // Validate name
        if (name === '') {
            showError('name', 'Name is required');
            isValid = false;
        } else if (name.length < 2) {
            showError('name', 'Name must be at least 2 characters');
            isValid = false;
        } else if (!/^[a-zA-Z\s]+$/.test(name)) {
            showError('name', 'Name should only contain letters and spaces');
            isValid = false;
        }

        // Validate email
        if (email === '') {
            showError('email', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Please enter a valid email address (e.g., name@example.com)');
            isValid = false;
        }

        // Validate phone (if provided)
        if (phone !== '' && !isValidPhone(phone)) {
            showError('phone', 'Please enter a valid phone number');
            isValid = false;
        }

        // Validate skills
        if (skills === '') {
            showError('skills', 'Please tell us about your skills and experience');
            isValid = false;
        } else if (skills.length < 10) {
            showError('skills', 'Please provide more detail (at least 10 characters)');
            isValid = false;
        }

        // Validate message
        if (message === '') {
            showError('message', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showError('message', 'Please provide more detail (at least 10 characters)');
            isValid = false;
        }

        // Validate terms
        if (!terms) {
            showError('terms', 'You must agree to be contacted');
            isValid = false;
        }

        // If form is valid
        if (isValid) {
            // Log form data (in a real application, this would be sent to a server)
            console.log('Form submitted with data:', {
                name: name,
                email: email,
                phone: phone,
                skills: skills,
                message: message,
                submittedAt: new Date().toLocaleString()
            });

            // Show success message
            successMessage.style.display = 'block';

            // Reset form
            form.reset();

            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Hide success message after 5 seconds (optional)
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);
        } else {
            // Scroll to first error
            const firstErrorField = document.querySelector('.error');
            if (firstErrorField) {
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstErrorField.focus();
            }
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active link highlighting on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});
