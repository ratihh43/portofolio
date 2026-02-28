// =============================
// Animasi Skill Saat Scroll
// =============================
const skills = document.querySelectorAll(".skill-level");

function showSkills() {
  skills.forEach(skill => {
    const skillTop = skill.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (skillTop < windowHeight - 50) {
      skill.style.width = skill.getAttribute("style").match(/\d+/) + "%";
    }
  });
}

window.addEventListener("scroll", showSkills);


// =============================
// Navbar Active Saat Scroll
// =============================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.style.color = "#eedce4";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "#ff5da2";
    }
  });
});


// =============================
// Typing Loop Ulang
// =============================
const typing = document.querySelector(".typing");

setInterval(() => {
  typing.style.animation = "none";
  typing.offsetHeight; 
  typing.style.animation = null;
}, 4000);


// =============================
// Form Alert
// =============================
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Pesan berhasil dikirim 💌 Terima kasih sudah menghubungi!");
  form.reset();
});