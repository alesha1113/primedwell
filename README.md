# PRIMEDWELL – Apartment Reservation System

A responsive website where visitors can explore Ordinary, Luxury and Executive apartments and book a stay.

Built with **HTML5, CSS3, Bootstrap 5 and vanilla JavaScript**.

## Features

- **Availability search:** choose dates and guests to see which apartments are free and the total price
- **Apartment details:** photo slider, what is provided, and a monthly calendar with free and booked days
- **Reservation form:** checks the email, Pakistani mobile number (`0300-1234567`), CNIC (`12345-1234567-1`), dates and guest limit, and does not allow a stay on dates that are already booked
- **Live bill:** apartment price, extras, and 10% off for 7 nights or longer
- **Receipt** that can be printed
- **My bookings:** see your bookings and cancel a stay that has not started
- **Apartment finder:** write "4 people, under 20000, with a balcony" and get a suggestion. It uses keyword matching in JavaScript, not an AI service
- **Dark mode** that is remembered
- Comparison table, photo gallery, and a layout for phones, tablets and desktops

## Run it

No installation needed. Open `index.html` in any browser, or use the VS Code **Live Server** extension.

## Project structure

```
primedwell/
├── index.html          Home page: hero, about, apartments, gallery, booking form
├── ordinary.html, luxury.html, executive.html    Apartment details
├── reservation.html    Booking confirmation page
├── css/style.css       Custom styles
├── css/bootstrap.css   Bootstrap 5
├── bookings.html       My bookings
├── js/data.js          Apartments, prices, dates, saved bookings, dark mode
├── js/script.js        Home page: search, reservation form, gallery
├── js/calendar.js      Availability calendar
├── js/bookings.js      My bookings page
├── js/finder.js        Apartment finder
├── js/details.js       Photo slider on the details pages
├── js/bootstrap.js     Bootstrap 5
└── images/
```

> Prices and the booked dates are samples for the demo. Bookings are saved only in your own browser (localStorage), without the phone number and CNIC. There is no server: this is a frontend project.

Photos on the details pages from [Unsplash](https://unsplash.com/license): [1](https://unsplash.com/photos/DhFHtkECn7Q), [2](https://unsplash.com/photos/UXFJ-6Zj27M), [3](https://unsplash.com/photos/U7PitHRnTNU), [4](https://unsplash.com/photos/NoPzk4m4jHc), [5](https://unsplash.com/photos/RUvW1KGD9a4), [6](https://unsplash.com/photos/NDapMfAONIg), [7](https://unsplash.com/photos/M6a_MWnHJd4), [8](https://unsplash.com/photos/aGyE-Pjl4EQ), [9](https://unsplash.com/photos/aDtv0uDomA0), [10](https://unsplash.com/photos/iAftdIcgpFc), [11](https://unsplash.com/photos/UPbYh3A5cdg), [12](https://unsplash.com/photos/L4iRkKL5dng), [13](https://unsplash.com/photos/3d4sSUChunA), [14](https://unsplash.com/photos/z7FHIdFDeyw).

## How it was built

The first version was made for a university course in 2024. In December 2026 the search, calendar, bill, bookings, finder and dark mode were added with the help of an AI coding assistant (Claude).

## Authors

**Alesha Mannan** and Nadia – Web Application Development, University of Central Punjab (2024)
