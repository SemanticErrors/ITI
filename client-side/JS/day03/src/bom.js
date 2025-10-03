function openWindowThenCloseIt() {
    var newWindow = window.open("https://google.com", "_blank", "width=600, height=300");
    setTimeout(()=> {
        newWindow.close();
    }, 3000);
}

function alertUserAgent() {
    const userAgent = navigator.userAgent;
    alert("User Agent: " +  userAgent);
}

function isBrowserOnline() {
    const browserStatus = navigator.onLine ? "online" : "offline";
    alert("Browser Status: " + browserStatus);
}

function reloadAfter(time) {
    setTimeout(()=> {
        location.reload();
    }, time)
}

function backOnePage() {
    history.back();
}

function forwardOnePage() {
    history.forward();
}

function getScreenData() {
    const width = screen.width;
    const height = screen.height;
    const screenData = `Screen width ${width} and hieght ${height}`;
    console.log(screenData);
    document.getElementById("screenSize").textContent = screenData;
}

let timeoutID;
function hyperLinkChange() {
    timeoutID = setTimeout(() => {
        let link = document.getElementById("hyperLink");
        link.textContent = "Google";
        link.href = "https://www.google.com";
    }, 2000);
}
function hyperLinkCancel() {
    clearTimeout(timeoutID);
}

let intervalId;
let mainTitle = document.title;
function updateTitle() {
    intervalId = setInterval(()=> {
        let date = new Date();
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();

        const title = `${hours}:${minutes}:${seconds}`;
        document.title = title;
    }, 1000)
}
function updateTitleStop() {
    clearInterval(intervalId);
    document.title = mainTitle;
}

function askUSer() {
    let userChoice = confirm("Do you want to continue?");
    let userAnswer = "user said " + (userChoice ? "yes" : "no");

    console.log(userAnswer);
}
