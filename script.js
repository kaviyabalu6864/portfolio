
function toggleMenu() {
    document.getElementById("menu")
        .classList.toggle("show");
}

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("message").textContent =
            "Thank you! Your message has been received.";

        this.reset();
    });
