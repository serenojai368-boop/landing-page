
// IMAGE CAROUSEL
const imagecarrousel = document.querySelectorAll(
    ".image-carrousel-slide"
);

const carrouseldots = document.querySelectorAll(
    ".image-carrousel-dot"
);

const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let currentImage = 0;

// Function to display selected slide
function showImage(index) {

    imagecarrousel.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    carrouseldots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    currentImage = index;
}

// Next image
nextImage.addEventListener("click", function() {

    currentImage = (currentImage + 1) % imagecarrousel.length;

    showImage(currentImage);

});

// Previous image
previousImage.addEventListener("click", function() {

    currentImage =
        (currentImage - 1 + imagecarrousel.length)
        % imagecarrousel.length;

    showImage(currentImage);

});

// Carousel dots
carrouseldots.forEach((dot, index) => {

    dot.addEventListener("click", function() {

        showImage(index);

    });

});


// MOBILE NAVIGATION MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a navigation link
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! Your message has been received."
    );

    contactForm.reset();

});
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});