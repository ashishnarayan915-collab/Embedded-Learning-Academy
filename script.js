const languageToggle = document.getElementById("languageToggle");
let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageToggle.textContent = language === "en" ? "हिंदी" : "English";
  languageToggle.setAttribute("aria-label", language === "en" ? "Switch to Hindi" : "Switch to English");
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "hi" : "en");
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open"));
});

const feedback = document.getElementById("quizFeedback");
document.querySelectorAll(".answer").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".answer").forEach((item) => item.classList.remove("correct-choice", "wrong-choice"));
    const isCorrect = button.dataset.answer === "correct";
    button.classList.add(isCorrect ? "correct-choice" : "wrong-choice");
    feedback.textContent = isCorrect
      ? (currentLanguage === "en"
          ? "Correct! Flash memory is non-volatile, so the program remains stored when power is off."
          : "सही जवाब! Flash मेमोरी non-volatile होती है, इसलिए बिजली बंद होने पर भी प्रोग्राम सुरक्षित रहता है।")
      : (currentLanguage === "en"
          ? "Not quite. The correct answer is Flash. It is non-volatile memory used to store firmware."
          : "यह सही नहीं है। सही जवाब Flash है। यह non-volatile मेमोरी है जिसमें फर्मवेयर स्टोर होता है।");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
