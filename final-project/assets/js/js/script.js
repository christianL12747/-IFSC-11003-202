// Mobile navigation: this makes the menu easier to use on small screens.
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    const menuIsOpen = mainNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
  });
}

// FAQ accordion: answers open when a visitor activates a question.
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const answerId = button.getAttribute("aria-controls");
    const answer = answerId
      ? document.getElementById(answerId)
      : button.closest(".faq-item").querySelector(".faq-answer");
    if (!answer) return;

    const answerIsOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", !answerIsOpen);
    answer.hidden = answerIsOpen;

    const symbol = button.querySelector("span");
    if (symbol) {
      symbol.textContent = answerIsOpen ? "+" : "−";
    }
  });
});