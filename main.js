let correctUser = "Imisshim";
let correctPass = "MissKoNaUngMatangkadSa8E";

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === correctUser && pass === correctPass) {
        alert("Access granted! Welcome " + user);
    } else {
        alert("Access denied. Incorrect username and/or password.");
    }
}

function toggleInstructions() {
    let text = document.getElementById("instructions");
    text.innerHTML = text.innerHTML === "" 
        ? "Enter the correct username and password to access the page." 
        : "";
}

function checkBoxFunc() {
    let check = document.getElementById("check").checked;

    switch (check) {
        case true:
            document.getElementById("checkMsg").innerHTML = "Your session will stay active.";
            break;
        case false:
            document.getElementById("checkMsg").innerHTML = "";
            break;
    }
}