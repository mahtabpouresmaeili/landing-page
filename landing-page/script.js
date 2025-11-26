// Mobile nav toggle
const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  // Close nav when clicking a link (on mobile)
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });
}

// Smooth scroll for buttons with data-scroll
document.querySelectorAll("[data-scroll]").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const targetSelector = btn.getAttribute("data-scroll");
    const target = document.querySelector(targetSelector);
    if (!target) return;

    e.preventDefault();
    const headerOffset = 70;
    const elementPosition = target.getBoundingClientRect().top + window.scrollY;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  });
});

const form = document.querySelector('.contact-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
     
//  const data = {
//    name: document.getElementById('name').value,
//    email: document.getElementById('email').value,
//    message: document.getElementById('message').value,
//  };

//  fetch(https://formspree.io/f/mblyqvll, {
//    method: 'POST',
//    headers: { 'Content-Type': 'application/json' },
//    body: JSON.stringify(data),
//  });


  const formData = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });
    if (res.ok) {
      statusEl.textContent = "Thank you! Your message has been sent.";
      statusEl.style.color = "#a5b4fc";
      form.reset();
    } else {
      const data = await res.json();
      statusEl.textContent = data.error || "Oops! There was a problem.";
      statusEl.style.color = "#f97373";
    }
  } catch (err) {
    statusEl.textContent = "Network error. Try again.";
    statusEl.style.color = "#f97373";
  }
});

