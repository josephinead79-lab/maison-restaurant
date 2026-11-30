
// ==================================
// MAISON RESTAURANT
// CONTACT FORM FUNCTIONALITY
// ==================================


// Find the contact form on the page
const contactForm = document.querySelector("#contact-form");

// Find the paragraph where our message will appear
const formMessage = document.querySelector("#form-message");


// Check that both elements exist before continuing
if (contactForm && formMessage) {

    // Listen for someone submitting the form
    contactForm.addEventListener("submit", function(event) {

        // Stop the browser from refreshing the page
        event.preventDefault();

        // Get the visitor's name
        const nameInput = document.querySelector("#full-name");

        const customerName = nameInput.value.trim();

        // Display a demonstration confirmation message
        formMessage.textContent =
            `Thank you, ${customerName}! Your enquiry has been recorded for this website demonstration. No real reservation or message has been sent.`;

        // Clear the form fields
        contactForm.reset();

    });

}
