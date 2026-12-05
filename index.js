function startPlay() {
    alert("Game Started!");
    document.getElementById("status").innerHTML = "Status: Playing Match";
}

function loginMsg() {
    var name = prompt("Enter your name:");
    if (name) {
        alert("Welcome " + name);
        document.getElementById("status").innerHTML = "Logged in as: " + name;
    }
}

function signupMsg() {
    alert("Sign Up successful!");
}
function checkPiece(pieceName) {
    document.getElementById("status").innerHTML = "Selected Piece: " + pieceName;
}
function showMenu() {
    var links = document.getElementById("nav-links");
    if (links.style.display === "block") {
        links.style.display = "none";
    } else {
        links.style.display = "block";
    }
}