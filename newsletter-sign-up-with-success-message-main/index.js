const form = document.getElementById("form");
const emailEl = document.getElementById("email-error")
const newsLetterEl = document.getElementById("newsletter-container")
const successEl = document.getElementById("newsletter-success")
const submitBtnEl = document.getElementById("submit");
const successBtnEl = document.getElementById("submit-btn")

const emailInput = form.elements.email;
const handleSubmit = ( e) => {
  e.preventDefault();


  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData);

  if(!data.email?.trim()){
    emailEl.textContent ="Email is required"
    return;
  }
 if (emailInput.validity.patternMismatch || emailInput.validity.typeMismatch) {
  emailEl.textContent = "Enter a valid email address";
  return;
}

emailEl.textContent = "";
newsLetterEl.hidden = true;
successEl.hidden = false;

}

form.addEventListener("submit",handleSubmit)





successBtnEl.addEventListener("click",() => {
  form.reset();
 newsLetterEl.hidden = false;
  successEl.hidden = true;
})
