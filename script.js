/* ===========================
   SCROLL ANIMATION
=========================== */

// Elements jinpe animation chahiye
const animatedElements = document.querySelectorAll(".animate, .reveal");

function scrollAnimation() {
  animatedElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // Jab element screen me aaye
    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }
  });
}

// Scroll & Load dono pe chale
window.addEventListener("scroll", scrollAnimation);
window.addEventListener("load", scrollAnimation);


/* ===========================
   BUTTON CLICK ACTION
=========================== */

document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    alert("Thanks for joining Seven AI 🚀");
  });
});

