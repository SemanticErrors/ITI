function logFirstList() {
    firstUl = document.getElementsByTagName("ul")[0];
    console.log(firstUl)

    console.log(`children:`, firstUl.children);
    console.log(`childNodes:`, firstUl.childNodes);
    /**
     * children: elements only tags
     * childnodes: includes children + text
     */
}

function logBodyChilds() {
    let bodyChildrenTags = [];
    for (let child of document.body.children)
        bodyChildrenTags.push(child.tagName);

    console.log(bodyChildrenTags.join(" "));
}

function logDomChildren() {
    let parent = document.getElementById("dom");

    for (let node of parent.childNodes)
        if (node.nodeType === Node.ELEMENT_NODE)
            console.log(node.tagName);
}

function firstChildsEx() {
    const container = document.getElementById("dom");
    
    console.log("firstChild: ", container.firstChild);
    console.log("firstElementChild: ", container.firstElementChild);
}

function explainChildsConcepts() {
    explaination = `
      - firstChild: returns the very first child node of the container.
            which can is a text node mostly.
    
      - firstElementChild: returns the first actual ELEMENT node 
            (ignores text nodes) which is h2.
    `

    alert(explaination);
}

function listNames() {
    let names = [];
    const lists = document.getElementById("names").children;

    for (let li of lists)
        names.push(li.textContent);

    let prompt = `
    All names <li> elements using children:
    ${names.join(", ")}
    `;

    alert(prompt);

}

function logSiblings() {
    const firstLi = document.getElementById("f_list");
    const siblings = firstLi.parentElement.children;

    for (let sibling of siblings)
        if (sibling !== firstLi)
            console.log(sibling.tagName, sibling.textContent);
}

function traverseList() {
    const ul = document.getElementById("names");

    console.log("Traversing with nextSibling:");
    let node = ul.firstChild;
    while (node) {
        console.log(node.nodeName, "=>", node.nodeType);
        node = node.nextSibling;
    }

    console.log("Traversing with nextElementSibling");
    let element = ul.firstElementChild;
    while (element) {
        console.log(element.tagName, "=>", element.textContent);
        element = element.nextElementSibling;
    }
}

function countDomElementChildren() {
    let count = 0;
    const parent = document.getElementById("dom");

    for (let node of parent.childNodes)
        if (node.nodeType === Node.ELEMENT_NODE)
            count++;

    alert("dom container children count: " + count);
}

function logFormInputs() {
    const form = document.forms[0];
    let message = "Form Inputs:\n\n";

    for (let element of form.elements)
        if (element.tagName !== "BUTTON" && element.name)
            message += `Name: ${element.name}, Value: ${element.value}\n`;
    alert(message);
}

function logForms() {
    for (let form of document.forms)
        console.log("Form name:", form.name);
}

function logImages() {
    for (let img of document.images)
        console.log("Image src:", img.src);
}

function disableFormInputs() {
    const form = document.forms["regesterationForm"];

    for (let field of form.elements)
        field.disabled = true;
}

function filterLargeImages() {
    const allImages = Array.from(document.images);
    const largeImages = allImages.filter(img => img.width > 100);

    console.log("Images with width > 100px:");
    largeImages.forEach(img => console.log(img.src));

    alert(`Found ${largeImages.length} images wider than 100px`);
}
