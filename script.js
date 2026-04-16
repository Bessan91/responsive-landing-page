/* ======================
   Navbar Toggle
====================== */
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
});

/* close menu when click link */
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});


/* ======================
   Slider Buttons (What We Give)
====================== */
const cardsContainer = document.querySelector(".what-cards");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");

rightBtn.addEventListener("click", () => {
  cardsContainer.scrollBy({
    left: 250,
    behavior: "smooth"
  });
});

leftBtn.addEventListener("click", () => {
  cardsContainer.scrollBy({
    left: -250,
    behavior: "smooth"
  });
});


/* ======================
   Counter Animation
====================== */
const counters = document.querySelectorAll(".num");
const selectedCourse = document.querySelector(".selected-course");
let counterStarted = false;

function startCounter(counter) {
  const target = +counter.getAttribute("data-target");
  let count = 0;
  const speed = target / 100;

  const updateCounter = () => {
    count += speed;

    if (count < target) {
      counter.innerText = Math.floor(count).toLocaleString();
      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = target.toLocaleString();
    }
  };

  updateCounter();
}

window.addEventListener("scroll", () => {
  const sectionTop = selectedCourse.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (sectionTop < screenHeight && !counterStarted) {
    counters.forEach(counter => startCounter(counter));
    counterStarted = true;
  }
});


/* ======================
   Scroll To Top Button
====================== */
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    scrollTopBtn.style.display = "block";
  } else {
    scrollTopBtn.style.display = "none";
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* ======================
   Active Link on Scroll
====================== */
const sections = document.querySelectorAll("section, footer");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});


