// Home page: availability search, reservation form, gallery and mobile menu

const form = document.getElementById('reservationForm');
const typeSelect = document.getElementById('apartmentType');
const checkIn = document.getElementById('checkIn');
const checkOut = document.getElementById('checkOut');
const guests = document.getElementById('guests');
const summary = document.getElementById('priceSummary');
const extraBoxes = document.querySelectorAll('input[name="extras"]');

document.getElementById('year').textContent = new Date().getFullYear();

// Check-in from today, check-out at least one day after check-in
function limitDates(inBox, outBox) {
    inBox.min = TODAY;
    outBox.min = addDays(inBox.value || TODAY, 1);
}

// ---------- 1. Availability search ----------

const searchForm = document.getElementById('searchForm');
const searchIn = document.getElementById('searchIn');
const searchOut = document.getElementById('searchOut');
const searchGuests = document.getElementById('searchGuests');
const searchError = document.getElementById('searchError');
const searchMessage = document.getElementById('searchMessage');
const cards = document.querySelectorAll('[data-type]');

limitDates(searchIn, searchOut);
searchIn.addEventListener('change', function () { limitDates(searchIn, searchOut); });

searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const nights = nightsBetween(searchIn.value, searchOut.value);
    if (nights < 1 || searchIn.value < TODAY) {
        searchError.textContent = 'Choose a check-in date from today and a later check-out date.';
        return;
    }

    searchError.textContent = '';

    let free = 0;
    cards.forEach(function (card) {
        const type = card.dataset.type;
        const status = card.querySelector('.card-status');
        const enoughSpace = Number(searchGuests.value) <= APARTMENTS[type].guests;
        const available = isAvailable(type, searchIn.value, searchOut.value);

        if (!enoughSpace) {
            status.textContent = 'Too small for ' + searchGuests.value + ' guests';
        } else if (!available) {
            status.textContent = 'Booked on these dates';
        } else {
            const bill = calculatePrice(type, nights, Number(searchGuests.value), []);
            status.textContent = 'Available: ' + formatRs(bill.total) + ' for ' + nights + (nights === 1 ? ' night' : ' nights');
            free++;
        }
        card.classList.toggle('is-free', enoughSpace && available);
        card.classList.toggle('is-taken', !(enoughSpace && available));
    });

    searchMessage.textContent = free === 0
        ? 'No apartment is free for this search. Try other dates or fewer guests.'
        : free + (free === 1 ? ' apartment is' : ' apartments are') + ' free from ' + showDate(searchIn.value) + ' to ' + showDate(searchOut.value) + '.';

    // Copy the search into the reservation form
    checkIn.value = searchIn.value;
    checkOut.value = searchOut.value;
    guests.value = searchGuests.value;
    updateForm();

    // Show the result on the apartment cards
    document.getElementById('apartments').scrollIntoView();
});

// ---------- 2. Reservation form ----------

function chosenExtras() {
    return Array.from(extraBoxes).filter(function (box) { return box.checked; }).map(function (box) { return box.value; });
}

// Runs after every change: date limits, guest limit, availability and price
function updateForm() {
    const type = typeSelect.value;
    limitDates(checkIn, checkOut);

    const maxGuests = type ? APARTMENTS[type].guests : 6;
    guests.max = maxGuests;
    document.getElementById('guestsHelp').textContent = 'Between 1 and ' + maxGuests + ' guests.';

    const nights = nightsBetween(checkIn.value, checkOut.value);
    checkIn.setCustomValidity('');
    checkOut.setCustomValidity(checkOut.value && nights < 1 ? 'Check-out must be after check-in' : '');
    document.getElementById('checkInHelp').textContent = 'Choose a check-in date from today onwards.';

    if (!type || nights < 1 || checkIn.value < TODAY) {
        summary.textContent = 'Choose an apartment and dates to see the total.';
        return;
    }
    if (!isAvailable(type, checkIn.value, checkOut.value)) {
        checkIn.setCustomValidity('Already booked');
        document.getElementById('checkInHelp').textContent = 'This apartment is already booked on these dates.';
        summary.textContent = 'The ' + type + ' apartment is already booked on these dates. Please choose other dates.';
        return;
    }
    showBill(summary, calculatePrice(type, nights, Number(guests.value) || 1, chosenExtras()));
}

form.addEventListener('change', updateForm);
guests.addEventListener('input', updateForm);

// The details pages open index.html?type=Luxury#reserve: choose that apartment in the form
const chosenType = new URLSearchParams(window.location.search).get('type');
if (Object.keys(APARTMENTS).includes(chosenType)) {
    typeSelect.value = chosenType;
}
updateForm();

form.addEventListener('submit', function (event) {
    event.preventDefault();
    updateForm();

    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        form.querySelector('input:invalid, select:invalid').focus();
        return;
    }

    const nights = nightsBetween(checkIn.value, checkOut.value);
    const bill = calculatePrice(typeSelect.value, nights, Number(guests.value), chosenExtras());
    const booking = {
        reference: 'PD-' + Date.now().toString(36).toUpperCase(),
        name: (form.firstName.value + ' ' + form.lastName.value).trim(),
        email: form.email.value.trim(),
        apartmentType: typeSelect.value,
        checkIn: checkIn.value,
        checkOut: checkOut.value,
        nights: nights,
        guests: Number(guests.value),
        bill: bill
    };

    if (!saveBookings(getBookings().concat(booking))) {
        summary.textContent = 'Your browser is blocking storage, so the booking could not be saved.';
        return;
    }
    window.location.href = 'reservation.html?ref=' + booking.reference;
});

// ---------- 3. Gallery: click a photo to see it larger ----------

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.hidden = false;
    });
});
function closeLightbox() { lightbox.hidden = true; }
lightbox.addEventListener('click', function (event) { if (event.target !== lightboxImg) { closeLightbox(); } });
document.addEventListener('keydown', function (event) { if (event.key === 'Escape') { closeLightbox(); } });

// ---------- 4. Close the mobile menu after a link is tapped ----------

const nav = document.getElementById('mainNav');
nav.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
        if (nav.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(nav).hide();
        }
    });
});
