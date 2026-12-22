// Data and small functions that every page uses

const APARTMENTS = {
    Ordinary:  { price: 8000,  guests: 2, page: 'ordinary.html',  image: 'images/ordinary.jpg',
                 has: ['wifi', 'kitchen'] },
    Luxury:    { price: 18000, guests: 4, page: 'luxury.html',    image: 'images/luxury.jpg',
                 has: ['wifi', 'kitchen', 'balcony', 'washing machine', 'parking', 'bathtub'] },
    Executive: { price: 25000, guests: 6, page: 'executive.html', image: 'images/executive.jpg',
                 has: ['wifi', 'kitchen', 'desk', 'washing machine', 'parking', 'breakfast', 'bathtub'] }
};

// Extras. "per" says how the price is counted.
const EXTRAS = {
    breakfast: { name: 'Breakfast',      price: 1000, per: 'guest and night' },
    bed:       { name: 'Extra bed',      price: 2000, per: 'night' },
    pickup:    { name: 'Airport pickup', price: 3500, per: 'stay' }
};

const LONG_STAY_NIGHTS = 7;      // from 7 nights...
const LONG_STAY_DISCOUNT = 0.10; // ...10% off the apartment price

// ---------- Dates (always text like "2026-12-31") ----------

function toISO(date) {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
}

function addDays(isoDate, days) {
    const date = new Date(isoDate + 'T12:00:00');
    date.setDate(date.getDate() + days);
    return toISO(date);
}

function nightsBetween(checkIn, checkOut) {
    if (!checkIn || !checkOut) { return 0; }
    return Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
}

function showDate(isoDate) {
    return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatRs(amount) {
    return 'Rs. ' + amount.toLocaleString('en-US');
}

const TODAY = toISO(new Date());

// ---------- Bookings (saved in this browser with localStorage) ----------

function getBookings() {
    try {
        return JSON.parse(localStorage.getItem('primedwellBookings')) || [];
    } catch (error) {
        return [];
    }
}

function saveBookings(bookings) {
    try {
        localStorage.setItem('primedwellBookings', JSON.stringify(bookings));
        return true;
    } catch (error) {
        return false;
    }
}

// Sample dates that are already taken, counted from today, so the calendar is never empty
const SAMPLE_BOOKED = {
    Ordinary:  [[3, 6], [15, 18]],
    Luxury:    [[1, 4], [12, 17]],
    Executive: [[7, 11], [22, 25]]
};

// All taken dates of one apartment: the samples and the bookings made in this browser
function getBookedRanges(type) {
    const ranges = SAMPLE_BOOKED[type].map(function (days) {
        return { from: addDays(TODAY, days[0]), to: addDays(TODAY, days[1]) };
    });
    getBookings().forEach(function (booking) {
        if (booking.apartmentType === type) {
            ranges.push({ from: booking.checkIn, to: booking.checkOut });
        }
    });
    return ranges;
}

// Two stays overlap when each one starts before the other one ends.
// The check-out day is free again, so a new guest can arrive on it.
function isAvailable(type, checkIn, checkOut) {
    return !getBookedRanges(type).some(function (range) {
        return checkIn < range.to && checkOut > range.from;
    });
}

// ---------- Price ----------

// Returns every line of the bill and the total
function calculatePrice(type, nights, guests, extras) {
    const room = APARTMENTS[type].price * nights;
    const lines = [{ text: type + ' apartment, ' + nights + (nights === 1 ? ' night' : ' nights'), amount: room }];

    if (nights >= LONG_STAY_NIGHTS) {
        lines.push({ text: 'Long stay discount (10%)', amount: -room * LONG_STAY_DISCOUNT });
    }
    extras.forEach(function (key) {
        const extra = EXTRAS[key];
        let amount = extra.price;
        if (extra.per === 'night') { amount = extra.price * nights; }
        if (extra.per === 'guest and night') { amount = extra.price * nights * guests; }
        // Breakfast is already included in some apartments
        if (APARTMENTS[type].has.includes(key)) { amount = 0; }
        lines.push({ text: extra.name + (amount === 0 ? ' (included)' : ''), amount: amount });
    });

    const total = lines.reduce(function (sum, line) { return sum + line.amount; }, 0);
    return { lines: lines, total: total };
}

// Writes the bill into a page element. textContent keeps user input from being read as HTML.
function showBill(element, bill) {
    element.textContent = '';
    bill.lines.concat({ text: 'Total', amount: bill.total, total: true }).forEach(function (line) {
        const row = document.createElement('div');
        row.className = line.total ? 'bill-row bill-total' : 'bill-row';
        const name = document.createElement('span');
        const amount = document.createElement('span');
        name.textContent = line.text;
        amount.textContent = (line.amount < 0 ? '- ' : '') + formatRs(Math.abs(line.amount));
        row.append(name, amount);
        element.append(row);
    });
}

// ---------- Dark mode ----------

const themeButton = document.getElementById('themeButton');

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeButton) {
        themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    }
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('primedwellTheme') || 'light'; } catch (error) { /* storage is blocked */ }
setTheme(savedTheme);

if (themeButton) {
    themeButton.addEventListener('click', function () {
        const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        setTheme(theme);
        try { localStorage.setItem('primedwellTheme', theme); } catch (error) { /* storage is blocked */ }
    });
}
