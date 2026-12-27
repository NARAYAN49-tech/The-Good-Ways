// Hamburger Icon
const menuToggle = document.getElementById("menu");
document.querySelectorAll("#items .item").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.checked = false;
        menuToggle.style.color = "#5f8f00"
    });
});

// API Implementation

let phrases = document.querySelector(".phrases");
// api url
let apiurl = "https://gomezmig03.github.io/MotivationalAPI/en.json";

async function getQuotes() {
    let res = await fetch(apiurl);
    const data = await res.json();
    let len = data.length;
    
    for(let i=0; i<len; i++) {
        let box = document.createElement("div");
        let heading = document.createElement("h3");
        let author = document.createElement("p");
        
        box.classList.add("box");
        heading.classList.add("phrase");
        author.classList.add("text");

        heading.textContent = `${data[i].phrase}`;
        author.textContent = `${data[i].author}`;

        box.appendChild(heading);
        box.appendChild(author);
        phrases.appendChild(box);
    }
    console.log(data);
}

setTimeout(() => {
    getQuotes();
}, 2000);


// Form Validation

const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formSuccess = document.getElementById("formSuccess");

// Shows or clears an error for one field
function setError(input, errorId, message) {
    const field = input.parentElement;
    document.getElementById(errorId).textContent = message;
    field.classList.toggle("invalid", message !== "");
    field.classList.toggle("valid", message === "");
}

// Each validator returns true if valid
function validateName() {
    const value = nameInput.value.trim();
    if (value === "") {
        setError(nameInput, "nameError", "Name is required.");
        return false;
    }
    if (value.length < 3) {
        setError(nameInput, "nameError", "Name must be at least 3 characters.");
        return false;
    }
    if (!/^[\p{L}\s.'-]+$/u.test(value)) {
        setError(nameInput, "nameError", "Name can contain only letters and spaces.");
        return false;
    }
    setError(nameInput, "nameError", "");
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (value === "") {
        setError(emailInput, "emailError", "Email is required.");
        return false;
    }
    if (!pattern.test(value)) {
        setError(emailInput, "emailError", "Enter a valid email, like name@example.com.");
        return false;
    }
    setError(emailInput, "emailError", "");
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();
    if (value === "") {
        setError(messageInput, "messageError", "Message is required.");
        return false;
    }
    if (value.length < 10) {
        setError(messageInput, "messageError", "Message must be at least 10 characters.");
        return false;
    }
    setError(messageInput, "messageError", "");
    return true;
}

// Live feedback while the user types or leaves a field
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
messageInput.addEventListener("blur", validateMessage);

nameInput.addEventListener("input", () => nameInput.parentElement.classList.contains("invalid") && validateName());
emailInput.addEventListener("input", () => emailInput.parentElement.classList.contains("invalid") && validateEmail());
messageInput.addEventListener("input", () => messageInput.parentElement.classList.contains("invalid") && validateMessage());

// Validate everything on submit
form.addEventListener("submit", (event) => {
    event.preventDefault();          // stop the page from reloading
    formSuccess.textContent = "";

    // run all three so every error shows at once
    const nameOk = validateName();
    const emailOk = validateEmail();
    const messageOk = validateMessage();

    if (nameOk && emailOk && messageOk) {
        formSuccess.textContent = "Thank you! Your enquiry has been submitted.";
        form.reset();
        document.querySelectorAll(".field").forEach((f) => f.classList.remove("valid", "invalid"));
        // Later: send the data to a server or service here
    }
});

