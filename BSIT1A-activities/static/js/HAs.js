document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".skill-bar span").forEach((el) => {
    const val = el.getAttribute("data-value") || 0;
    el.style.width = "0%";

    setTimeout(() => (el.style.width = val + "%"), 120);
  });
});

// Initialize EmailJS with your public key
(function () {
  emailjs.init("FUsblCFN33xDcP8o7"); // Add quotes around your public key
})();

// Add contact form functionality
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const btn = document.querySelector(".send-btn");
    btn.textContent = "Sending...";

    const templateParams = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    emailjs
      .send("service_6dn9tlf", "template_8in99pn", templateParams) // Add quotes around IDs
      .then(
        function () {
          btn.textContent = "Message Sent!";
          document.getElementById("contact-form").reset();
          setTimeout(() => (btn.textContent = "Send Message"), 3000);
        },
        function (error) {
          console.log("FAILED...", error);
          btn.textContent = "Failed to send";
          setTimeout(() => (btn.textContent = "Send Message"), 3000);
        }
      );
  });

// Smooth scrolling for navigation links
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

window.addEventListener("scroll", () => {
  let current = "";

  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".navbar a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
});

document.getElementById("theme-toggle").addEventListener("click", function () {
  const body = document.body;
  const icon = this.querySelector("i");

  if (body.classList.contains("light-mode")) {
    body.classList.remove("light-mode");
    icon.classList.remove("ri-moon-line");
    icon.classList.add("ri-sun-line");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.add("light-mode");
    icon.classList.remove("ri-sun-line");
    icon.classList.add("ri-moon-line");
    localStorage.setItem("theme", "light");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    document
      .querySelector(".theme-toggle i")
      .classList.replace("ri-sun-line", "ri-moon-line");
  }
});
// Menu toggle functionality
document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar');

    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent click from bubbling up
        navbar.classList.toggle('active');
        menuIcon.classList.toggle('ri-menu-line');
        menuIcon.classList.toggle('ri-close-line');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuIcon.contains(e.target) && !navbar.contains(e.target)) {
            navbar.classList.remove('active');
            menuIcon.classList.remove('ri-close-line');
            menuIcon.classList.add('ri-menu-line');
        }
    });

    // Close menu when clicking on nav links
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            menuIcon.classList.remove('ri-close-line');
            menuIcon.classList.add('ri-menu-line');
        });
    });
});

// ... rest of your existing JavaScript code ...
