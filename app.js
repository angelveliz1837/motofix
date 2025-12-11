/* --------------------------------------------------
    SLIDER AUTOMÁTICO DEL BANNER
-------------------------------------------------- */
let slides = document.querySelectorAll('.banner .slide');
let index = 0;

function showSlides() {
    slides.forEach(s => s.classList.remove('active'));
    slides[index].classList.add('active');
    index = (index + 1) % slides.length;
}

setInterval(showSlides, 3500);


/* --------------------------------------------------
    EMAILJS – CONFIGURACIÓN
-------------------------------------------------- */
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); 
    // ⚠️ Cambia esto con tu PUBLIC KEY real
})();

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    Swal.fire({
        title: "Enviando...",
        text: "Por favor espera un momento.",
        icon: "info",
        showConfirmButton: false,
        allowOutsideClick: false
    });

    emailjs.sendForm("service_default", "template_default", this)
        .then(() => {
            Swal.fire({
                title: "¡Enviado!",
                text: "Tu solicitud ha sido enviada correctamente.",
                icon: "success",
                timer: 2500,
                showConfirmButton: false
            });

            this.reset();
        })
        .catch(() => {
            Swal.fire({
                title: "Error",
                text: "Hubo un problema al enviar el formulario.",
                icon: "error"
            });
        });
});
