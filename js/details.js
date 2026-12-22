// Photo slider on the apartment details pages (Bootstrap carousel)
var box = document.getElementById('photos');
var slider = new bootstrap.Carousel(box, { interval: false });
var thumbs = document.querySelectorAll('.thumbs button');

// Show photo number 0, 1, 2... when a small picture is clicked
function showPhoto(number) {
    slider.to(number);
}

// Mark the small picture of the photo that is open
box.addEventListener('slide.bs.carousel', function (event) {
    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.toggle('active', i === event.to);
    }
});
