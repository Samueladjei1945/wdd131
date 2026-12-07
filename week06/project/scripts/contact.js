const suggestionForm = document.querySelector("#suggestion-form");
const formMessage = document.querySelector("#form-message");

suggestionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "Thanks for your suggestion! This demo form is not connected to a message service.";
  suggestionForm.reset();
});
