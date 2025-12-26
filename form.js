const form = document.querySelector("#practiceForm")
const email = document.querySelector("#email")
const emailError = document.querySelector(".emailError")

const country = document.querySelector("#country")
const countryError = document.querySelector(".countryError")

const post = document.querySelector("#post")
const postError = document.querySelector(".postError")

const password = document.querySelector("#password")
const passwordError = document.querySelector(".passwordError")

const passwordConfirm = document.querySelector("#passwordConfirm")
const passwordConfirmError = document.querySelector(".passwordConfirmError")

function showinputError(input,errorElement, messages){
    if (input.validity.valueMissing){
        errorElement.textContent = messages.valueMissing;
        } else if (
        input.validity.typeMismatch){
        errorElement.textContent = messages.typeMismatch;
        }
        else if (
        input.validity.patternMismatch){
        errorElement.textContent = messages.patternMismatch;
        }
        else if (
        input.validity.tooShort){
        errorElement.textContent = messages.tooShort;
        } else {
        errorElement.textContent = "";
        }
    }

const emailMessages = {
    valueMissing: "Where is the email??",
    typeMismatch: "That is not an emil"
}

const countryMessages = {
    valueMissing: "Put your country in",
    patternMismatch: "No numbers in a country"
}

const postMessages = {
    valueMissing: "OK where is the postal address",
    patternMismatch: "Wrong postal code format"

}

const passwordMessages = {
    valueMissing: "put in a password lil nigga",
    patternMismatch: "shi should include letters and numbers",
    tooShort: "Shit should be at least 8 characters"

}

email.addEventListener( "input", () => {
    showinputError(email,emailError, emailMessages)
})

country.addEventListener( "input", () => {
    showinputError(country,countryError, countryMessages)
})

post.addEventListener( "input", () => {
    showinputError(post, postError, postMessages)
})

password.addEventListener( "input", () => {
    showinputError(password, passwordError, passwordMessages)
})

passwordConfirm.addEventListener("input", () => {
    if (passwordConfirm.value !== password.value ){
        passwordConfirmError.textContent = "Wrong password lil bro";
    } else {
        passwordConfirmError.textContent = "";
    }
})




form.addEventListener("submit", (event) => {
    let hasError = false;
    if (!email.validity.valid) {
        showinputError(email, emailError, emailMessages);
        hasError = true;
    } if (!country.validity.valid){
        showinputError(country, countryError, countryMessages);
        hasError = true;
    } if (!post.validity.valid) {
        showinputError(post, postError, postMessages);
        hasError = true;
    }
        if (!password.validity.valid) {
        showinputError( password, passwordError, passwordMessages);
        hasError = true;
        }if
    (passwordConfirm.value !== password.value)
        { passwordConfirmError.textContent = "Wrong password lil bro"
        hasError = true;
        }
    if (hasError){
        event.preventDefault();
    }
})







