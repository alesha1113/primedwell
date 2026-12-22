// Availability calendar on the apartment details pages
// The page says which apartment it is: <div id="calendar" data-type="Luxury">

const calendar = document.getElementById('calendar');
const calendarTitle = document.getElementById('calendarTitle');
const previousMonth = document.getElementById('previousMonth');
let shownMonth = TODAY.slice(0, 7); // for example "2026-12"

function moveMonth(step) {
    const date = new Date(shownMonth + '-15T12:00:00');
    date.setMonth(date.getMonth() + step);
    shownMonth = toISO(date).slice(0, 7);
    drawCalendar();
}

function drawCalendar() {
    const firstDay = new Date(shownMonth + '-01T12:00:00');
    const daysInMonth = new Date(firstDay.getFullYear(), firstDay.getMonth() + 1, 0).getDate();
    const emptyCells = (firstDay.getDay() + 6) % 7; // the week starts on Monday

    calendarTitle.textContent = firstDay.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    previousMonth.disabled = shownMonth === TODAY.slice(0, 7);
    calendar.textContent = '';

    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach(function (name) {
        addCell(name, 'day-name');
    });
    for (let i = 0; i < emptyCells; i++) { addCell('', ''); }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = shownMonth + '-' + String(day).padStart(2, '0');
        if (date < TODAY) {
            addCell(day, 'day past');
        } else if (isAvailable(calendar.dataset.type, date, addDays(date, 1))) {
            addCell(day, 'day free', 'Available');
        } else {
            addCell(day, 'day booked', 'Booked');
        }
    }
}

function addCell(text, className, label) {
    const cell = document.createElement('div');
    cell.textContent = text;
    cell.className = className;
    if (label) { cell.title = label; cell.setAttribute('aria-label', text + ', ' + label); }
    calendar.append(cell);
}

previousMonth.addEventListener('click', function () { moveMonth(-1); });
document.getElementById('nextMonth').addEventListener('click', function () { moveMonth(1); });
drawCalendar();
