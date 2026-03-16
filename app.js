let nombreReservations = 0;

function init() {
    preselectDepuisURL();
    attachEventListeners();
}

function preselectDepuisURL() {
    const params = new URLSearchParams(window.location.search);
    const matchId = params.get('match');
    if (matchId) {
        document.getElementById('match').value = matchId;
        document.getElementById('section-formulaire').scrollIntoView({ behavior: 'smooth' });
    }
}

function incrementerCompteur() {
    nombreReservations++;
    document.getElementById('compteur').textContent = nombreReservations;
}

function attachEventListeners() {
    document.getElementById('burger').addEventListener('click', function() {
        document.getElementById('mobile-menu').classList.toggle('hidden');
        document.getElementById('mobile-menu').classList.toggle('flex');
    });

    document.getElementById('form-reservation').addEventListener('submit', function(e) {
        e.preventDefault();
        incrementerCompteur();
    });
}

init();