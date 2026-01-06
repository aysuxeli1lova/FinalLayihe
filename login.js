let login = document.querySelector(".formDiv");
let sign = document.querySelector(".sign");
let loginButton = document.querySelector(".logBtn");
let signUpBtn = document.querySelector(".spanSign");
let createBtn = document.querySelector(".create");
let kodLogin = document.querySelector(".parolSign")
let gmailLogin = document.querySelector(".emailLogin");
let singEmail = document.querySelector(".email")
let kodSign = document.querySelector(".parol")

let usersGmail = ["Ferid@gmail.com"];
let usersPassword = ["12345678"];


createBtn.addEventListener("click", () => {
    if (kodSign.value.length >= 8) {
        usersGmail.push(singEmail.value);
        usersPassword.push(kodSign.value);
        sign.style.display = "none";
        login.style.display = "block";

    } else {
        alert("parol 8 ve 8 reqemliden cox olmalidir!")
    }
})



signUpBtn.addEventListener("click", () => {
    sign.style.display = "block";
    login.style.display = "none";

});

loginButton.addEventListener("click", () => {
    let email = gmailLogin.value;
    let password = kodLogin.value;

    let index = usersGmail.indexOf(email);

    if (index !== -1 && usersPassword[index] === password) {
        window.location.href = "game.html";
    } else {
        alert("Parol və ya gmail yanlışdır");
    }
});


