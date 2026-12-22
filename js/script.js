// PRIMEDWELL - reservation logic, gallery lightbox and small UI helpers
(function () {
    'use strict';

    var PRICES = { Ordinary: 8000, Luxury: 18000, Executive: 25000 };
    var MAX_GUESTS = { Ordinary: 2, Luxury: 4, Executive: 6 };

    var form = document.getElementById('reservationForm');
    var typeSelect = document.getElementById('apartmentType');
    var checkIn = document.getElementById('checkIn');
    var checkOut = document.getElementById('checkOut');
    var summary = document.getElementById('priceSummary');

    document.getElementById('year').textContent = new Date().getFullYear();

    // Dates: check-in from today, check-out at least one day after check-in
    function toISO(date) {
        var local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
        return local.toISOString().slice(0, 10);
    }
    var today = toISO(new Date());
    checkIn.min = today;
    checkOut.min = today;

    function nightsBetween(a, b) {
        if (!a || !b) { return 0; }
        return Math.round((new Date(b) - new Date(a)) / 86400000);
    }

    function formatRs(n) {
        return 'Rs. ' + n.toLocaleString('en-PK');
    }

    function updateSummary() {
        if (checkIn.value) {
            var next = new Date(checkIn.value);
            next.setDate(next.getDate() + 1);
            checkOut.min = toISO(next);
        }
        var nights = nightsBetween(checkIn.value, checkOut.value);
        var price = PRICES[typeSelect.value];
        if (price && nights > 0) {
            summary.textContent = typeSelect.value + ' apartment × ' + nights + (nights === 1 ? ' night' : ' nights') +
                ' = ' + formatRs(price * nights);
        } else {
            summary.textContent = 'Choose an apartment and dates to see the total.';
        }
    }
    [typeSelect, checkIn, checkOut].forEach(function (el) { el.addEventListener('change', updateSummary); });

    // The details pages open index.html?type=Luxury#reserve: choose that apartment in the form
    var chosen = new URLSearchParams(window.location.search).get('type');
    if (PRICES[chosen]) {
        typeSelect.value = chosen;
        updateGuests();
        updateSummary();
    }

    // Every apartment has its own maximum number of guests
    function updateGuests() {
        var max = MAX_GUESTS[typeSelect.value] || 6;
        form.guests.max = max;
        document.getElementById('guestsHelp').textContent = 'Between 1 and ' + max + ' guests.';
    }
    typeSelect.addEventListener('change', updateGuests);

    // Validate and "submit" the reservation
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        var nights = nightsBetween(checkIn.value, checkOut.value);
        checkIn.setCustomValidity(checkIn.value && checkIn.value < today ? 'past' : '');
        checkOut.setCustomValidity(checkOut.value && nights < 1 ? 'before' : '');

        if (!form.checkValidity()) {
            form.classList.add('was-validated');
            var firstInvalid = form.querySelector(':invalid');
            if (firstInvalid) { firstInvalid.focus(); }
            return;
        }

        var data = {
            reference: 'PD-' + Date.now().toString(36).toUpperCase(),
            name: (form.firstName.value + ' ' + form.lastName.value).trim(),
            email: form.email.value.trim(),
            phone: form.phone.value.trim(),
            apartmentType: typeSelect.value,
            checkIn: checkIn.value,
            checkOut: checkOut.value,
            nights: nights,
            guests: Number(form.guests.value),
            total: PRICES[typeSelect.value] * nights
        };

        try {
            sessionStorage.setItem('primedwellReservation', JSON.stringify(data));
        } catch (e) { /* storage blocked - confirmation page falls back to a generic message */ }

        window.location.href = 'reservation.html';
    });

    // Gallery lightbox
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = lightbox.querySelector('img');
    document.querySelectorAll('.gallery-item').forEach(function (item) {
        item.addEventListener('click', function () {
            var img = item.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.hidden = false;
        });
    });
    function closeLightbox() { lightbox.hidden = true; }
    lightbox.addEventListener('click', function (e) { if (e.target !== lightboxImg) { closeLightbox(); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeLightbox(); } });

    // Close the mobile menu after a link is tapped
    var nav = document.getElementById('mainNav');
    nav.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (nav.classList.contains('show') && window.bootstrap) {
                window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
            }
        });
    });
})();
