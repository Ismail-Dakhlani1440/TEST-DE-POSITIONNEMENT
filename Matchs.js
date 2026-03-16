function init() {
    chargerMatchs();
    attachEventListeners();
}

function chargerMatchs() {
    fetch('Matchs.json')
        .then(function(response) { return response.json(); })
        .then(function(matchs) { afficherMatchs(matchs); })
        .catch(function(error) { afficherErreur(); console.error(error); });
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
    titre.textContent = match.equipe1 + ' vs ' + match.equipe2;

    const date = document.createElement('p');
    date.className = 'text-sm text-gray-500';
    date.textContent = 'Date : ' + match.date;

    const heure = document.createElement('p');
    heure.className = 'text-sm text-gray-500';
    heure.textContent = 'Heure : ' + match.heure;

    const stade = document.createElement('p');
    stade.className = 'text-sm text-gray-500 mb-3';
    stade.textContent = 'Stade : ' + match.stade;

    const prix = document.createElement('p');
    prix.className = 'text-sm text-gray-600 mb-4';
    prix.textContent = 'Prix — Tribune : ' + match.prix.tribune + ' MAD | Virage : ' + match.prix.virage + ' MAD | Pelouse : ' + match.prix.pelouse + ' MAD';

    const bouton = document.createElement('button');
    bouton.className = 'bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2 rounded';
    bouton.textContent = 'Réserver';
    bouton.dataset.matchId = match.id;

    card.appendChild(titre);
    card.appendChild(date);
    card.appendChild(heure);
    card.appendChild(stade);
    card.appendChild(prix);
    card.appendChild(bouton);

    return card;
}

function afficherErreur() {
    document.getElementById('matchs-container').innerHTML = '<p class="text-red-500 text-sm">Erreur lors du chargement des matchs.</p>';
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