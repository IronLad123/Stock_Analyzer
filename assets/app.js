// Shared Utility & Global Logic for Stock Analyzer Engine

document.addEventListener("DOMContentLoaded", () => {
  // Navigation active highlighting
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  // Countdown timer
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

  // FAQ Accordion
  document.querySelectorAll("[data-faq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-faq");
      const answer = document.getElementById(targetId);
      if (!answer) return;
      const isOpen = answer.style.display === "block";
      answer.style.display = isOpen ? "none" : "block";
    });
  });

  // Form Submissions
  const form = document.querySelector("[data-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Your submission has been logged successfully.");
    });
  }
});

// CSV Line Parser handling quotes and commas cleanly
function parseCSVLine(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (c === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += c;
    }
  }
  result.push(cur.trim());
  return result;
}

// Sample Stock Data Store for Interactive Charts
const STOCK_DATA = {
  NVDA: {
    name: "NVIDIA Corporation",
    price: 124.80,
    change: "+3.4%",
    pe: 72.4,
    marketCap: "$3.07 T",
    history: [92.4, 98.1, 104.5, 112.0, 118.6, 124.80]
  },
  MSFT: {
    name: "Microsoft Corporation",
    price: 448.90,
    change: "+0.8%",
    pe: 36.2,
    marketCap: "$3.33 T",
    history: [390.2, 405.0, 418.5, 425.4, 438.1, 448.90]
  },
  META: {
    name: "Meta Platforms Inc",
    price: 512.40,
    change: "+1.9%",
    pe: 28.5,
    marketCap: "$1.30 T",
    history: [465.0, 478.2, 485.4, 492.0, 504.1, 512.40]
  },
  TSLA: {
    name: "Tesla Inc",
    price: 248.50,
    change: "-1.2%",
    pe: 61.8,
    marketCap: "$792 B",
    history: [182.0, 195.4, 210.2, 224.5, 252.0, 248.50]
  },
  GOOGL: {
    name: "Alphabet Inc",
    price: 182.30,
    change: "+0.5%",
    pe: 26.1,
    marketCap: "$2.25 T",
    history: [155.0, 162.4, 168.9, 174.2, 178.5, 182.30]
  },
  AMZN: {
    name: "Amazon.com Inc",
    price: 186.20,
    change: "+1.1%",
    pe: 43.7,
    marketCap: "$1.94 T",
    history: [170.1, 174.5, 179.0, 182.4, 184.1, 186.20]
  }
};
