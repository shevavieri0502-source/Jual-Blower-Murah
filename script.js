// ================= NAVBAR SCROLL =================
window.addEventListener("scroll", () => {

  const navbar = document.getElementById("navbar");

  if(window.scrollY > 50){
    navbar.classList.add("scrolled");
  }else{
    navbar.classList.remove("scrolled");
  }

});

// ================= ACTIVE MENU =================
const currentPage =
window.location.pathname.split("/").pop()
|| "index.html";

document.querySelectorAll("nav a").forEach(link => {

  const linkPage =
  link.getAttribute("href");

  if(linkPage === currentPage){
    link.classList.add("active");
  }

});

// ================= SLIDER =================
const slides =
document.querySelectorAll(".slide");

const nextBtn =
document.querySelector(".next");

const prevBtn =
document.querySelector(".prev");

let currentSlide = 0;

// TAMPILKAN SLIDE
function showSlide(index){

  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");

}

// NEXT BUTTON
nextBtn.addEventListener("click", () => {

  currentSlide++;

  if(currentSlide >= slides.length){
    currentSlide = 0;
  }

  showSlide(currentSlide);

});

// PREV BUTTON
prevBtn.addEventListener("click", () => {

  currentSlide--;

  if(currentSlide < 0){
    currentSlide = slides.length - 1;
  }

  showSlide(currentSlide);

});