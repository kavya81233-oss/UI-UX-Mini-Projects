// Turnover Counter

let count = 0;

let turnoverTimer = setInterval(() => {

document.getElementById("count").innerHTML =
count + "%";

count++;

if(count > 27){
clearInterval(turnoverTimer);
}

},50);


// Result Counter

let result = 0;

let resultTimer = setInterval(() => {

document.getElementById("resultValue").innerHTML =
result + "%";

result++;

if(result > 81){
clearInterval(resultTimer);
}

},20);