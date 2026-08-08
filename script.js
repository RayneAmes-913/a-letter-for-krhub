const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");
const noBtn = document.getElementById("noBtn");
const forgiveScrollBtn = document.getElementById("forgiveScrollBtn");

const envelopeScene = document.getElementById("envelopeScene");
const envelopeVisual = document.getElementById("envelopeVisual");
const envelopeToggle = document.getElementById("envelopeToggle");
const envelopeHint = document.getElementById("envelopeHint");
const openLetterBtn = document.getElementById("openLetterBtn");
const topLetterBtn = document.getElementById("topLetterBtn");

function setEnvelope(open) {
  envelopeScene.classList.toggle("open", open);
  envelopeToggle.textContent = open ? "💌 Close my letter" : "💌 Open my letter";
  envelopeHint.textContent = open
    ? "okay… this is the part where I stop joking for a second ♡"
    : "sealed with a tiny bit of panic and a lot of sincerity 😭";
}

function toggleEnvelope() {
  setEnvelope(!envelopeScene.classList.contains("open"));
}

function scrollToLetterAndOpen() {
  document.getElementById("letter").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  window.setTimeout(() => setEnvelope(true), 520);
}

openLetterBtn.addEventListener("click", scrollToLetterAndOpen);
topLetterBtn.addEventListener("click", scrollToLetterAndOpen);
envelopeToggle.addEventListener("click", toggleEnvelope);
envelopeVisual.addEventListener("click", toggleEnvelope);

envelopeVisual.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleEnvelope();
  }
});

surpriseBtn.addEventListener("click", () => {
  const isOpen = surpriseMessage.style.display === "block";
  surpriseMessage.style.display = isOpen ? "none" : "block";
  surpriseBtn.textContent = isOpen ? "Open Surprise" : "Hide Surprise";
});

yesBtn.addEventListener("click", () => {
  openModal(
    "Thank you 🥹",
    "Thank you for giving my apology a chance. I know words are not always enough, but I truly mean this from the heart."
  );
});

maybeBtn.addEventListener("click", () => {
  openModal(
    "I understand 💗",
    "That’s okay. Take your time. No pressure. I’d rather you be honest than force an okay. I’ll still mean my apology tomorrow, and the day after that."
  );
});

noBtn.addEventListener("mouseenter", dodgeNoButton);

noBtn.addEventListener("touchstart", (e) => {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    dodgeNoButton();
  }
}, { passive: false });

function dodgeNoButton() {
  const x = Math.floor(Math.random() * 160) - 80;
  const y = Math.floor(Math.random() * 90) - 45;
  noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${Math.random() * 8 - 4}deg)`;
}

noBtn.addEventListener("click", () => {
  openModal(
    "Aray 😭",
    "Wala na, malungkot na ako ☹️ Okay, deserve... but I’m still really sorry. I’ll try to make things right. Thank you."
  );
});

forgiveScrollBtn.addEventListener("click", () => {
  document.getElementById("forgive").scrollIntoView({ behavior: "smooth" });
});

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
  }
});

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.remove("hidden");
}
