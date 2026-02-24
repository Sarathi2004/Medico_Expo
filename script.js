(function() {
    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('registrationForm');
        const feedback = document.getElementById('formFeedback');
        
        // If form doesn't exist on page, exit
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();   

            // Get form fields
            const name = document.getElementById('fullName')?.value.trim();
            const mobile = document.getElementById('mobile')?.value.trim();
            const city = document.getElementById('city')?.value.trim();
            const neet = document.getElementById('neetStatus')?.value;
            const preference = document.getElementById('preference')?.value.trim();
            const educationLoan = document.getElementById('educationLoan')?.value || 'Not specified';

            // Validation
            if (!name || !mobile || !city || !neet || !preference) {
                feedback.style.color = '#b02f2f';
                feedback.textContent = '⚠️ Please fill all required fields.';
                return;
            }

            // Mobile number validation (at least 10 digits)
            const mobileDigits = mobile.replace(/\D/g, '');
            if (mobileDigits.length < 10) {
                feedback.style.color = '#b02f2f';
                feedback.textContent = '⚠️ Please enter a valid 10-digit mobile number.';
                return;
            }

            // WhatsApp message
            const whatsappMessage = `*MEDICO EXPO 2026 Registration*%0A%0A` +
                `*Name:* ${name}%0A` +
                `*Mobile:* ${mobile}%0A` +
                `*City:* ${city}%0A` +
                `*NEET Status:* ${neet}%0A` +
                `*College Preference:* ${preference}%0A` +
                `*Education Loan:* ${educationLoan}`;

            // WhatsApp number 
            const whatsappNumber = '919790589329'; 
            
            // WhatsApp URL
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');

            // Success message
            feedback.style.color = '#0b5c3b';
            feedback.textContent = '✓ Registration received! WhatsApp opened to send your details.';

            // Log form data 
            console.log('Form submitted:', {
                name,
                mobile,
                city,
                neet,
                preference,
                educationLoan
            });

            // Clear form after successful submission
            // form.reset();
        });

        // smooth scrolling for anchor links 
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === "#") return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Mobile number input formatting 
        const mobileInput = document.getElementById('mobile');
        if (mobileInput) {
            mobileInput.addEventListener('input', function(e) {
                // Remove non-digits
                this.value = this.value.replace(/\D/g, '');
            });
        }
    });
})();