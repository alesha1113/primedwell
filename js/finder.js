// Apartment finder: the visitor writes what they need and gets a suggestion.
// It looks for numbers and keywords in the text. It is not connected to an AI service.

const finder = document.getElementById('finder');
const finderButton = document.getElementById('finderButton');
const finderForm = document.getElementById('finderForm');
const finderInput = document.getElementById('finderInput');
const finderChat = document.getElementById('finderChat');

// Words a visitor may use for each thing an apartment can have
const FEATURE_WORDS = {
    'balcony': ['balcony', 'terrace'],
    'desk': ['desk', 'office', 'work'],
    'breakfast': ['breakfast'],
    'parking': ['parking', 'car'],
    'washing machine': ['washing', 'laundry'],
    'bathtub': ['bathtub', 'bath tub']
};

function hasWord(text, word) {
    return new RegExp('\\b' + word + '\\b').test(text);
}

// "4 people, under 20,000 with a balcony" gives { guests: 4, budget: 20000, features: ['balcony'] }
function readNeeds(message) {
    const text = message.toLowerCase().replace(/(\d),(\d)/g, '$1$2').replace(/(\d+)\s*k\b/g, '$1000');
    const needs = { guests: 0, budget: 0, features: [] };

    const people = text.match(/(\d+)\s*(people|persons?|guests?|adults?|friends?)/);
    if (people) { needs.guests = Number(people[1]); }
    else if (hasWord(text, 'family')) { needs.guests = 4; }
    else if (hasWord(text, 'couple') || hasWord(text, 'two')) { needs.guests = 2; }
    else if (hasWord(text, 'alone') || hasWord(text, 'single')) { needs.guests = 1; }

    const money = text.match(/\d{4,}/);
    if (money) { needs.budget = Number(money[0]); }

    Object.keys(FEATURE_WORDS).forEach(function (feature) {
        if (FEATURE_WORDS[feature].some(function (word) { return hasWord(text, word); })) {
            needs.features.push(feature);
        }
    });
    return needs;
}

// The cheapest apartment that has everything, or null
function findApartment(needs) {
    const matches = Object.keys(APARTMENTS).filter(function (type) {
        const apartment = APARTMENTS[type];
        return apartment.guests >= needs.guests &&
            (needs.budget === 0 || apartment.price <= needs.budget) &&
            needs.features.every(function (feature) { return apartment.has.includes(feature); });
    });
    matches.sort(function (a, b) { return APARTMENTS[a].price - APARTMENTS[b].price; });
    return matches[0] || null;
}

function answer(message) {
    const text = message.toLowerCase();
    if (/check.?in|check.?out/.test(text)) { return { text: 'Check-in is from 2:00 PM and check-out is until 12:00 PM.' }; }
    if (hasWord(text, 'discount') || hasWord(text, 'offer')) { return { text: 'You get 10% off the apartment price when you stay 7 nights or longer.' }; }
    if (hasWord(text, 'cancel')) { return { text: 'Open My bookings in the menu. You can cancel any stay that has not started yet.' }; }

    const needs = readNeeds(message);
    if (!needs.guests && !needs.budget && !needs.features.length) {
        return { text: 'Tell me how many guests you are, your budget for one night, or what you need, such as a balcony, desk, parking or breakfast.' };
    }

    const type = findApartment(needs);
    if (!type) {
        return { text: 'No apartment has all of that. Try a higher budget, fewer guests or fewer extras. Our largest apartment takes 6 guests.' };
    }

    const reasons = [];
    if (needs.guests) { reasons.push('takes up to ' + APARTMENTS[type].guests + ' guests'); }
    if (needs.features.length) { reasons.push('has ' + needs.features.join(' and ')); }
    reasons.push('costs ' + formatRs(APARTMENTS[type].price) + ' a night');
    return { text: 'The ' + type + ' apartment fits. It ' + reasons.join(', ') + '.', type: type };
}

function addMessage(text, who, type) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble ' + who;
    bubble.textContent = text;
    if (type) {
        const link = document.createElement('a');
        link.href = APARTMENTS[type].page;
        link.textContent = 'See the ' + type + ' apartment';
        bubble.append(document.createElement('br'), link);
    }
    finderChat.append(bubble);
    finderChat.scrollTop = finderChat.scrollHeight;
}

finderForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const message = finderInput.value.trim();
    if (!message) { return; }
    addMessage(message, 'visitor');
    const reply = answer(message);
    addMessage(reply.text, 'helper', reply.type);
    finderInput.value = '';
});

function toggleFinder(open) {
    finder.hidden = !open;
    finderButton.setAttribute('aria-expanded', open);
    if (open) { finderInput.focus(); } else { finderButton.focus(); }
}
finderButton.addEventListener('click', function () { toggleFinder(finder.hidden); });
document.getElementById('finderClose').addEventListener('click', function () { toggleFinder(false); });
