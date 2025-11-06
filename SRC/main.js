function setformMessage(formElement, type, message) {
  const messageElement = formElement.querySelector(".form_massage");
  messageElement.textContent = message;
  messageElement.classList.remove("form_massage-error", "form_massage-success");
  messageElement.classList.add(`form_massage-${type}`);
}
function setformError(inputElement, message) {
  inputElement.classList.add("form_input-error");
  inputElement.parentElement.querySelector(
    ".form_input-error-massage"
  ).textContent = message;
}
function clearformError(inputElement) {
  inputElement.classList.remove("form_input-error");
  inputElement.parentElement.querySelector(
    ".form_input-error-massage"
  ).textContent = "";
}

document.addEventListener("DOMContentLoaded", () => {
  const loginform = document.querySelector("#LOGIN");
  const createauccontform = document.querySelector("#createaccunt");

  document.querySelector("#linkcreateaccunt").addEventListener("click", (e) => {
    e.preventDefault();
    loginform.classList.add("form_hidden");
    createauccontform.classList.remove("form_hidden");
  });

  document.querySelector("#linklogin").addEventListener("click", (e) => {
    e.preventDefault();
    loginform.classList.remove("form_hidden");
    createauccontform.classList.add("form_hidden");
  });

  loginform.addEventListener("submit", (e) => {
    e.preventDefault;
    setformMessage(loginform, "error", "invalide username/pasword");
  });
  document.querySelectorAll(".form_input").forEach((inputElement) => {
    inputElement.addEventListener("blur", (e) => {
      if (
        e.target.id === "signupUeserName" &&
        e.target.value.length > 0 &&
        e.target.value.length < 5
      ) {
        console.log("najighsa");
        setformError(inputElement, "uesrname must be least 5 charactr ");
      }
      if (
        e.target.id === "formPassword" &&
        e.target.value.length > 0 &&
        e.target.value.length < 8
      ) {
        console.log("najighsa");
        setformError(inputElement, "password must have be at least 8 charactr");
      }
    });
    inputElement.addEventListener('input',e => {
      clearformError(inputElement)
    } )
  });
});
