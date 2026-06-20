function showMessage() {
    document.getElementById("message").innerHTML =
        "Because he is hardworking, responsible, talented, and the cutest leader ever! 💙";
}

let darkMode = false;

function changeTheme() {

    if (!darkMode) {
        document.body.style.backgroundColor = "#2c2c2c";
        document.body.style.color = "white";
        darkMode = true;
    } else {
        document.body.style.backgroundColor = "#fdf6f0";
        document.body.style.color = "#333";
        darkMode = false;
    }

}

window.onload = function () {
    alert("Welcome to SHINYU Fanpage 💙");
}