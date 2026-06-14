function startTrading() {
    alert("Welcome to Ocampos Crypto Platform!");
}

function subscribeUser() {

    let email = document.getElementById("email").value;

    if(email === "") {
        alert("Please enter your email");
    }
    else {
        alert("Subscription Successful!");
    }
}

let userCount = 0;
let volumeCount = 0;

let users = document.getElementById("users");
let volume = document.getElementById("volume");

let counter = setInterval(() => {

    userCount += 5000;
    volumeCount += 50000;

    users.innerHTML = userCount.toLocaleString();

    volume.innerHTML =
    "$" + (volumeCount/1000000).toFixed(2) + "M";

    if(userCount >= 925000){

        users.innerHTML = "925K";
        volume.innerHTML = "$8,720M";

        clearInterval(counter);
    }

}, 10);