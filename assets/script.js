document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return; 


    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const successBox = document.getElementById("successBox");


    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); 


        clearErrors();


        let hasError = false;


        if (nameInput.value.trim() === "") {
            showError(nameInput, "İsim alanı boş bırakılamaz.");
            hasError = true;
        }


        if (emailInput.value.trim() === "") {
            showError(emailInput, "E-posta alanı boş bırakılamaz.");
            hasError = true;
        } else if (!validateEmail(emailInput.value.trim())) {
            showError(emailInput, "Lütfen geçerli bir e-posta adresi girin.");
            hasError = true;
        }


        if (messageInput.value.trim().length < 10) {
            showError(messageInput, "Mesaj en az 10 karakter olmalıdır.");
            hasError = true;
        }


        if (!hasError) {
            successBox.textContent = "Mesajınız başarıyla gönderildi";
            contactForm.reset();
        }
    });


    function showError(inputElement, message) {
        const errorSpan = inputElement.parentElement.querySelector(".error");
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }


    function clearErrors() {
        const errorSpans = contactForm.querySelectorAll(".error");
        errorSpans.forEach(span => span.textContent = "");
        successBox.textContent = "";
    }


    function validateEmail(email) {
        return /\S+@\S+\.\S+/.test(email);
    }
});