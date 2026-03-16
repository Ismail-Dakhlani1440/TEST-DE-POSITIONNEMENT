let matchsData = [];
let nombreReservations = 0;

function init() {
    chargerMatchs();
    attachEventListeners();
}

function chargerMatchs() {
    fetch('Matchs.json')
        .then(function(response) { return response.json(); })
        .then(function(matchs) {
            matchsData = matchs;
            afficherMatchs(matchs);
        })
        .catch(function(error) { afficherErreur(); console.error(error); });
}

function getMatchById(id) {
    return matchsData.find(function(match) {
        return match.id === id;
    });
}

function getMatchesSortedByPrice(categorie) {
    return [...matchsData].sort(function(a, b) {
        return a.prix[categorie] - b.prix[categorie];
    });
}

function getTotalRevenue(reservations) {
    return reservations.reduce(function(total, reservation) {
        const match = getMatchById(Number(reservation.matchId));
        const prixUnitaire = match.prix[reservation.categorie];
        return total + prixUnitaire * reservation.nbTickets;
    }, 0);
}

function formatMatchInfo(match) {
    return `${match.equipe1} vs ${match.equipe2} — ${match.date} à ${match.heure} — ${match.stade}`;
}

function afficherMatchs(matchs) {
    const container = document.getElementById('matchs-container');
    matchs.forEach(function(match) {
        container.appendChild(creerCarteMatch(match));
    });
}

function creerCarteMatch(match) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow p-5 border-l-4 border-red-500';

    const titre = document.createElement('h3');
    titre.className = 'text-base font-semibold text-gray-800 mb-2';
    titre.textContent = formatMatchInfo(match);

    const prix = document.createElement('p');
    prix.className = 'text-sm text-gray-600 mb-4';
    prix.textContent = `Prix — Tribune : ${match.prix.tribune} MAD | Virage : ${match.prix.virage} MAD | Pelouse : ${match.prix.pelouse} MAD`;

    const bouton = document.createElement('button');
    bouton.className = 'bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2 rounded';
    bouton.textContent = 'Réserver';
    bouton.dataset.matchId = match.id;

    card.appendChild(titre);
    card.appendChild(prix);
    card.appendChild(bouton);

    return card;
}

function afficherErreur() {
    document.getElementById('matchs-container').innerHTML = '<p class="text-red-500 text-sm">Erreur lors du chargement des matchs.</p>';
}

function incrementerCompteur() {
    nombreReservations++;
    document.getElementById('compteur').textContent = nombreReservations;
}

function preselectDepuisURL() {
    const params = new URLSearchParams(window.location.search);
    const matchId = params.get('match');
    if (matchId) {
        document.getElementById('match').value = matchId;
        document.getElementById('section-formulaire').scrollIntoView({ behavior: 'smooth' });
    }
}

function attachEventListeners() {
    document.getElementById('burger').addEventListener('click', function() {
        document.getElementById('mobile-menu').classList.toggle('hidden');
        document.getElementById('mobile-menu').classList.toggle('flex');
    });

    document.getElementById('matchs-container').addEventListener('click', function(e) {
        if (e.target.dataset.matchId) {
            window.location.href = 'index.html?match=' + e.target.dataset.matchId;
        }
    });
}

init();