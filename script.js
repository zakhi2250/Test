const facts = [
  "Katzen haben über 20 verschiedene Gesichtsmuskeln – genug, um selbst einen anspruchsvollen Blick zu zaubern.",
  "Das Schnurren liegt häufig zwischen 25 und 150 Hertz. Manche Forscher vermuten, dass diese Frequenzen bei der Knochenregeneration helfen können.",
  "Eine Katze kann ihren Kopf fast 180 Grad drehen. Ihre besonders beweglichen Halswirbel und elastische Haut machen das möglich.",
  "Katzen haben auf ihrer Zunge winzige, nach hinten gerichtete Stacheln aus Keratin. Damit putzen sie sich und lösen Fleisch von Knochen.",
  "Katzen kommunizieren mit etwa 100 verschiedenen Lauten. Viele davon liegen für uns Menschen außerhalb des gut hörbaren Bereichs.",
  "Die Nasenspiegel sind wie Fingerabdrücke einzigartig. Keine zwei Katzen haben exakt dasselbe Nasenmuster."
];

const navToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#site-nav");
const factButton = document.querySelector("#fact-button");
const factText = document.querySelector("#fact-text");
const factCount = document.querySelector("#fact-count");
let currentFact = 0;
let factTimer;

function closeNavigation() {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Menü öffnen");
  navigation.classList.remove("is-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Menü öffnen" : "Menü schließen");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

factButton.addEventListener("click", () => {
  let nextFact = currentFact;
  while (nextFact === currentFact) {
    nextFact = Math.floor(Math.random() * facts.length);
  }
  currentFact = nextFact;
  window.clearTimeout(factTimer);
  factText.classList.add("is-changing");
  factTimer = window.setTimeout(() => {
    factText.textContent = facts[currentFact];
    factCount.textContent = String(currentFact + 1);
    factText.classList.remove("is-changing");
  }, 150);
});

document.querySelector("#year").textContent = new Date().getFullYear();
