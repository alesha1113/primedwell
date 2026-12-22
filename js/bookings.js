// "My bookings" page: shows, prints and cancels the bookings saved in this browser

const list = document.getElementById('bookingList');
const template = document.getElementById('bookingTemplate');

function drawBookings() {
    const bookings = getBookings().sort(function (a, b) { return a.checkIn < b.checkIn ? -1 : 1; });
    document.getElementById('noBookings').hidden = bookings.length > 0;
    list.textContent = '';

    bookings.forEach(function (booking) {
        const card = template.content.cloneNode(true);
        card.querySelector('img').src = APARTMENTS[booking.apartmentType].image;
        card.querySelector('.b-type').textContent = booking.apartmentType + ' Apartment';
        card.querySelector('.b-status').textContent = getStatus(booking);
        card.querySelector('.b-dates').textContent = showDate(booking.checkIn) + ' to ' + showDate(booking.checkOut) +
            ', ' + booking.nights + (booking.nights === 1 ? ' night' : ' nights') +
            ', ' + booking.guests + (booking.guests === 1 ? ' guest' : ' guests');
        card.querySelector('.b-ref').textContent = 'Reference ' + booking.reference;
        card.querySelector('.b-total').textContent = formatRs(booking.bill.total);
        card.querySelector('.b-open').href = 'reservation.html?ref=' + booking.reference;

        const cancelButton = card.querySelector('.b-cancel');
        cancelButton.hidden = getStatus(booking) !== 'Upcoming';
        cancelButton.addEventListener('click', function () { askToCancel(booking); });
        list.append(card);
    });
}

function getStatus(booking) {
    if (booking.checkOut <= TODAY) { return 'Finished'; }
    if (booking.checkIn <= TODAY) { return 'Staying now'; }
    return 'Upcoming';
}

// Bootstrap modal asks first, because a cancelled booking cannot be brought back
const modal = new bootstrap.Modal(document.getElementById('cancelModal'));
let bookingToCancel = null;

function askToCancel(booking) {
    bookingToCancel = booking;
    document.getElementById('cancelText').textContent =
        booking.apartmentType + ' apartment, ' + showDate(booking.checkIn) + ' to ' + showDate(booking.checkOut) + '.';
    modal.show();
}

document.getElementById('confirmCancel').addEventListener('click', function () {
    saveBookings(getBookings().filter(function (booking) {
        return booking.reference !== bookingToCancel.reference;
    }));
    modal.hide();
    drawBookings();
});

drawBookings();
