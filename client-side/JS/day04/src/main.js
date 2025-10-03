function firstDivInnerHtml() {
    let documentDivs = document.getElementsByTagName("div");
    console.log(documentDivs[0].innerHTML);
}

function changeMyP() {
    let tag = document.getElementById("my-p");
    tag.innerText = "Hello DOM";
}

function logTargetDivNodeName() {
    let element = document.querySelector(".target-div");
    console.log("Node name:", element.nodeName);
}

function countDivs() {
    divs = document.querySelectorAll("div");
    console.log("divs count:", divs.length)
}

function setEmailDefaults() {
    let emailInputs = document.getElementsByName("user-email");
    emailInputs[0].value = "user@test.com";
}

function checkAndSetName() {
    let form = document.getElementById("form");
    let textInput = form.querySelector("#text-input");

    if (!textInput.hasAttribute("name"))
        textInput.setAttribute("name", "user-name");

    console.log("the tag has the attribute :", textInput.getAttribute("name"));
}

function updateMyP() {
    let tag = document.getElementById("my-p");
    tag.innerText += " - UPDATED";
}

let slides = document.querySelectorAll(".slider img");
let currentIndex = 0;
let intervalId = null;
function showSlide(index) {
    slides.forEach((img, i) => {
    img.style.display = i === index ? "block" : "none";
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

function startSlider() {
    if (!intervalId)
        intervalId = setInterval(nextSlide, 3000);
}

function stopSlider() {
    clearInterval(intervalId);
    intervalId = null;
}

showSlide(currentIndex);
startSlider();

function setNamePlaceholder() {
    let textInput = document.querySelector("#form #text-input");
    textInput.setAttribute("placeholder", "Type your full name");
}

function checkEmailRequired() {
    let emailInput = document.querySelector("#form input[name='user-email']");

    if (emailInput.hasAttribute("required")) {
        console.log("The email input already required");
    } else {
        console.log("The email input does not have required and is added now");
        emailInput.setAttribute("required", "");
    }
}

function showSelectedCountry() {
    let selected = document.getElementById('country');

    console.log("Selected value:", selected.value);
    alert("Selected value: " + selected.value);
}

function logCountryOptions() {
    let select = document.getElementById("country");
    
    for (let i = 0; i < select.options.length; i++) {
        let option = select.options[i];
        if (!option.value)
            continue;
        console.log("Text:", option.text, ", Value:", option.value);
    }
}

function selectEgypt() {
    let select = document.getElementById("country");
    select.value = "eg";
    console.log("Selected option:", select.value);
}

function selectByText(selectId, text) {
    let select = document.getElementById(selectId);
    for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text === text) {  // exact match
            select.selectedIndex = i;
            alert("Selected: " + select.options[i].text + " | Value: " + select.options[i].value);
            return;
        }
    }
    alert("No option found with text: " + text);
}

function askUserAndSelect() {
    let userInput = prompt("Enter the option text you want to select (e.g., Egypt, France, USA):");
    if (userInput) {
        selectByText("country", userInput);
    }
}

function replaceDiv2Content() {
    let div2 = document.getElementById("div-2");
    div2.innerHTML = "<p><b>Bold Text</b></p>"; // bold renders
}

function manageClasses() {
    let div2 = document.getElementById("div-2");
    div2.classList.add("class-a", "class-b");
    div2.classList.remove("class-b");
}

function toggleHiddenTwice() {
    let div2 = document.getElementById("div-2");
    div2.classList.toggle("hidden");
    div2.classList.toggle("hidden"); // final: visible
}

function insertAfter(refNode, newNode) {
    refNode.parentNode.insertBefore(newNode, refNode.nextSibling);
}

function addDynamicBox() {
    let div2 = document.getElementById("div-2");
    let box = document.createElement("div");
    box.innerText = "Dynamic Box";
    box.style.background = "yellow";
    div2.appendChild(box);
}

function insertParagraphBefore() {
    let div2 = document.getElementById("div-2");
    let p = document.createElement("p");
    p.textContent = "Inserted at beginning";
    div2.insertBefore(p, div2.firstChild);
}

function insertSpanAfter() {
    let div2 = document.getElementById("div-2");
    div2.insertAdjacentHTML("afterend", "<span>AFTER END</span>");
}

document.getElementById("form").onsubmit = function(e) {
    e.preventDefault();
    let text = this.querySelector("input[type='text']").value;
    let email = this.querySelector("input[type='email']").value;
    let select = this.querySelector("select").value;
    console.log("Text:", text, "Email:", email, "Select:", select);
};

document.getElementById("text-input").addEventListener("input", function() {
    console.log("Length:", this.value.length);
});

function validateEmailSimple(value) {
    return value.includes("@") && value.includes(".");
}
console.log(validateEmailSimple("user@mail.com")); // true
console.log(validateEmailSimple("a@b.org"));       // true
console.log(validateEmailSimple("user_at_mail"));  // false
console.log(validateEmailSimple("user.com"));      // false

function appendAndRemove() {
    let div2 = document.getElementById("div-2");
    let el = document.createElement("div");
    el.textContent = "Temp element";
    div2.appendChild(el);
    div2.removeChild(el);
}

function appendToWrapper() {
    let wrapper = document.getElementById("wrapper");
    let newEl = document.createElement("p");
    newEl.textContent = "Appended to wrapper";
    wrapper.appendChild(newEl);
}

function cloneDiv2() {
    let div2 = document.getElementById("div-2");
    let clone = div2.cloneNode(true);
    clone.id = "div-2-clone";
    insertAfter(div2, clone);
}

function highlightInputs(form) {
    let inputs = form.querySelectorAll("input[type='text'], input[type='email']");
    inputs.forEach(inp => inp.style.border = "2px solid green");
}
document.addEventListener("DOMContentLoaded", function() {
    highlightInputs(document.getElementById("form"));
});

function buildCard(title, content) {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${title}</h3><p>${content}</p>`;
    return card;
}
document.body.appendChild(buildCard("Card One", "Content 1"));
document.body.appendChild(buildCard("Card Two", "Content 2"));

document.body.addEventListener("click", function(e) {
    if (e.target.closest(".card")) {
        console.log("Card clicked:", e.target.closest(".card").querySelector("h3").innerText);
    }
});

function createDynamicList() {
    let ul = document.createElement("ul");
    for (let i = 1; i <= 10; i++) {
        let li = document.createElement("li");
        li.textContent = "Item " + i;
        li.className = (i % 2 === 0) ? "even" : "odd";
        ul.appendChild(li);
    }
    document.body.appendChild(ul);
}
createDynamicList();