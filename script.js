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

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.style.display =
    surpriseMessage.style.display === "block" ? "none" : "block";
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
    "That’s okay. Take your time. I’ll wait patiently and keep proving that my apology is sincere."
  );
});

noBtn.addEventListener("mouseenter", () => {
  const x = Math.floor(Math.random() * 150) - 75;
  const y = Math.floor(Math.random() * 80) - 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

noBtn.addEventListener("click", () => {
  openModal(
    "Aray 😭",
    "Wala na malungkot nako☹️",
    "Okay, deserve... but I’m still really sorry. I’ll try to make things right, Thank You"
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

