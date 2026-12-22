# PRIMEDWELL – Apartment Reservation System

A responsive website where visitors can explore Ordinary, Luxury and Executive apartments and book a stay.

Built with **HTML5, CSS3, Bootstrap 5 and vanilla JavaScript**.

## Features

- Responsive layout for phones, tablets and desktops, with a collapsible mobile menu
- A details page for each apartment: photo slider, size, and everything that is provided
- A table that compares the three apartments
- "Reserve this apartment" opens the booking form with that apartment already chosen
- Reservation form with validation: required fields, email, Pakistani mobile number (`0300-1234567`), CNIC (`12345-1234567-1`), check-in from today, check-out after check-in, and a guest limit for each apartment
- Live price summary (apartment type × nights)
- Confirmation page with a booking reference and all reservation details
- Photo gallery with a lightbox (click to enlarge, Esc to close)
- Accessible: labelled form fields, keyboard-friendly cards, alt text on images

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
├── js/script.js        Form validation, price calculation, gallery lightbox
├── js/details.js       Photo slider on the details pages
├── js/bootstrap.js     Bootstrap 5
└── images/
```

> Prices are sample values for the demo. Reservations are not saved to a server: this is a frontend project.

Photos on the details pages from [Unsplash](https://unsplash.com/license): [1](https://unsplash.com/photos/DhFHtkECn7Q), [2](https://unsplash.com/photos/UXFJ-6Zj27M), [3](https://unsplash.com/photos/U7PitHRnTNU), [4](https://unsplash.com/photos/NoPzk4m4jHc), [5](https://unsplash.com/photos/RUvW1KGD9a4), [6](https://unsplash.com/photos/NDapMfAONIg), [7](https://unsplash.com/photos/M6a_MWnHJd4), [8](https://unsplash.com/photos/aGyE-Pjl4EQ), [9](https://unsplash.com/photos/aDtv0uDomA0), [10](https://unsplash.com/photos/iAftdIcgpFc), [11](https://unsplash.com/photos/UPbYh3A5cdg), [12](https://unsplash.com/photos/L4iRkKL5dng), [13](https://unsplash.com/photos/3d4sSUChunA), [14](https://unsplash.com/photos/z7FHIdFDeyw).

## Authors

**Alesha Mannan** and Nadia – Web Application Development, University of Central Punjab (2024)
