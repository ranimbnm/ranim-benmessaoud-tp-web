
const reservationForm = document.getElementById("reservation-form");

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = reservationForm.querySelector('input[type="text"]').value;

    alert("Merci " + name + " ! Votre demande de réservation a été enregistrée.");

    reservationForm.reset();
});
