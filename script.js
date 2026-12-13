

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});




document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});



document.getElementById("year").textContent =
    new Date().getFullYear();



const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const service =
        document.getElementById("serviceType").value;

    const message =
        document.getElementById("projectMessage").value.trim();


    

    const whatsappNumber = "233247436383";


    const whatsappMessage =
        "Hello Eddikobby Building Construction!" +

        "\n\nMy name is: " + name +

        "\nMy phone number: " + phone +

        "\nService required: " + service +

        "\nProject details: " + message +

        "\n\nI would like to make an enquiry about your services.";


    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(whatsappMessage);


    window.open(whatsappURL, "_blank");

});
document.getElementById("callbackForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const message = document.getElementById("customerMessage").value;

    const businessNumber = "233XXXXXXXXX";

    const text = `Hello, I would like a call back.

Name: ${name}
My phone number: ${phone}
Project details: ${message}`;

    window.open(
        `https://wa.me/${businessNumber}?text=${encodeURIComponent(text)}`,
        "_blank"
    );
});