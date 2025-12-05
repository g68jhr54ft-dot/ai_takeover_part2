// Global script for AI Takeover Thesis – Part II dynamic behavior

// Run basic initialization on every page
window.addEventListener("DOMContentLoaded", () => {
  greetUser();
  updateYear();
});

// 1. Time-based greeting on the home page
function greetUser() {
  const heading = document.getElementById("welcomeMessage");
  if (!heading) return; // not on this page

  const hour = new Date().getHours();
  let message;

  if (hour < 12) {
    message = "Good morning — the AI era is just beginning.";
  } else if (hour < 18) {
    message = "Good afternoon — AI systems are already everywhere.";
  } else {
    message = "Good evening — even while you sleep, the models keep training.";
  }
  heading.textContent = message;
}

// 2. Random AI fact generator (home)
function showRandomFact() {
  const box = document.getElementById("factBox");
  if (!box) return;

  const facts = [
    "Some large models train on billions of sentences from around the internet.",
    "AI systems already write code, pass exams, and generate images on demand.",
    "Recommendation algorithms influence what billions of people watch each day.",
    "Many everyday devices quietly run machine learning models in the background.",
    "AI is used for fraud detection, hiring filters, medical imaging, and more."
  ];

  const index = Math.floor(Math.random() * facts.length);
  box.textContent = facts[index];
}

// 3. Interactive timeline (history page)
function loadTimeline() {
  const container = document.getElementById("timeline");
  if (!container) return;

  const milestones = [
    "1950s – Turing Test and early symbolic AI ideas.",
    "1960s–70s – Search algorithms and expert-system prototypes.",
    "1980s–90s – Statistical learning and early neural networks.",
    "2010s – Deep learning breakthroughs in vision, speech, and games.",
    "2020s – Large language models and generative AI tools used by the public."
  ];

  container.innerHTML = "";
  const list = document.createElement("ol");
  milestones.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
  });
  container.appendChild(list);
}

// 4. Future scenario generator (future page)
function predictFuture() {
  const target = document.getElementById("prediction");
  if (!target) return;

  const scenarios = [
    "AI automates most routine office work, forcing humans into more creative roles.",
    "Critical infrastructure is run primarily by AI, with humans supervising edge cases.",
    "Education becomes highly personalized through tutor-like AI agents.",
    "Governments negotiate global rules for training and deploying frontier models.",
    "Misuse and deepfakes force society to rethink how we trust information."
  ];

  const index = Math.floor(Math.random() * scenarios.length);
  target.textContent = scenarios[index];
}

// 5. Ask user for their AI fear level (future page)
function fearLevel() {
  const output = document.getElementById("fearOutput");
  if (!output) return;

  const value = prompt("On a scale from 1 to 10, how worried are you about an AI takeover?");
  if (value === null) {
    output.textContent = "You cancelled the rating.";
    return;
  }

  const num = Number(value);
  if (!Number.isFinite(num) || num < 1 || num > 10) {
    output.textContent = "Please enter a number between 1 and 10 next time.";
  } else if (num <= 4) {
    output.textContent = `Fear level ${num}: You’re pretty optimistic about AI.`;
  } else if (num <= 7) {
    output.textContent = `Fear level ${num}: You see both risks and opportunities.`;
  } else {
    output.textContent = `Fear level ${num}: You think AI takeover is a serious concern.`;
  }
}

// 6. Ethics hover box – highlight risk framing (ethics page)
function highlightRisk() {
  const box = document.getElementById("ethicsBox");
  if (!box) return;

  box.innerHTML = "<strong>Risk framing:</strong> Even without sci‑fi robots, small design choices in AI systems can shift power, shape behavior, and silently remove human oversight.";
}

// 7. Ethics hover box – restore default text
function removeHighlight() {
  const box = document.getElementById("ethicsBox");
  if (!box) return;

  box.textContent = "Move your mouse over this box to see a different framing of AI risk.";
}

// 8. Scroll-to-top button (ethics page)
function scrollTopPage() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 9. Contact form validation (contact page)
function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const msg = document.getElementById("msg");
  const response = document.getElementById("formResponse");

  if (!name || !email || !msg || !response) {
    return false;
  }

  const trimmedName = name.value.trim();
  const trimmedEmail = email.value.trim();
  const trimmedMsg = msg.value.trim();

  if (!trimmedName || !trimmedEmail || !trimmedMsg) {
    response.textContent = "Please fill out all three fields before sending.";
    response.style.color = "red";
    return false;
  }

  if (!trimmedEmail.includes("@") || !trimmedEmail.includes(".")) {
    response.textContent = "Please enter a valid email address.";
    response.style.color = "red";
    return false;
  }

  response.textContent = "Thank you for your thoughts! In a real app, this would send your message.";
  response.style.color = "green";
  return false; // keep it as a demo; don’t actually submit anywhere
}

// 10. Update footer year (all pages)
function updateYear() {
  const yearElements = document.querySelectorAll("footer .small");
  const currentYear = new Date().getFullYear();

  yearElements.forEach(el => {
    if (!el.dataset.originalText) {
      el.dataset.originalText = el.textContent;
    }
    el.textContent = el.dataset.originalText.replace("2025", currentYear);
  });
}
