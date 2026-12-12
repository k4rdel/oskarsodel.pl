// contact.js - builds a ready-to-send email from the contact form
(function(){
    const form = document.getElementById('contact-form');
    if (!form) return;

    const TO = 'sodeloskar22@gmail.com';

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        const subject = `Portfolio contact from ${name}`;
        const body = `${message}\n\n---\n${name}\n${email}`;

        window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
})();
