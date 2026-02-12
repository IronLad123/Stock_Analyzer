document.addEventListener("DOMContentLoaded", () => {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
    }
  });

  const countdownEl = document.querySelector("[data-countdown]");
  if (countdownEl) {
    let remaining = parseInt(countdownEl.dataset.countdown, 10) || 900;
    const updateCountdown = () => {
      const minutes = Math.floor(remaining / 60);
      const seconds = remaining % 60;
      countdownEl.textContent = `${minutes}m ${seconds}s`;
      remaining = remaining > 0 ? remaining - 1 : 900;
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-faq");
      const answer = document.getElementById(targetId);
      if (!answer) return;
      const isOpen = answer.style.display === "block";
      answer.style.display = isOpen ? "none" : "block";
    });
  });

  const acceptTerms = document.getElementById("acceptTerms");
  const acceptBtn = document.getElementById("acceptBtn");
  if (acceptTerms && acceptBtn) {
    acceptTerms.addEventListener("change", () => {
      acceptBtn.disabled = !acceptTerms.checked;
    });
    acceptBtn.addEventListener("click", () => {
      alert("Thanks for accepting the terms.");
    });
  }

  const subscribeBtn = document.getElementById("subscribeBtn");
  if (subscribeBtn) {
    subscribeBtn.addEventListener("click", () => {
      const emailInput = document.getElementById("email");
      if (emailInput && emailInput.value.trim()) {
        alert("Subscribed! You'll receive updates by email.");
        emailInput.value = "";
      } else {
        alert("Please enter a valid email.");
      }
    });
  }

  const form = document.querySelector("[data-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thanks! This demo form does not send data yet.");
    });
  }
});
