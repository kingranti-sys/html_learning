let images = [
    "./images/beach1.jpg",
    "./images/beach2.jpg",
    "./images/beach3.jpg",
    "./images/beach4.jpg",
    "./images/beach5.jpg"
];

let currentImage = 0;

let sliderImg = document.getElementById("slide-img"); 

function showImage() {
    sliderImg.src = images[currentImage];
}

function nextImage () {
    currentImage = (currentImage+1) % images.length;
    showImage();
}

function prevImage () {
    currentImage = (currentImage -1 + images.length) % images.length;
    showImage();
}

// Button Clicks
document.getElementById("next").addEventListener("click", nextImage);
document.getElementById("prev").addEventListener("click", prevImage);

//Auto Slides
setInterval(nextImage, 3000);