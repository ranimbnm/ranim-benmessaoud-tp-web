
// Fonctionnalité 1 : validation du formulaire
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent = "Merci ! Votre message a été pris en compte.";
    contactForm.reset();
});

// Fonctionnalité 2 : bouton retour en haut
const topButton = document.createElement("button");

topButton.textContent = "↑ Retour en haut";
topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
