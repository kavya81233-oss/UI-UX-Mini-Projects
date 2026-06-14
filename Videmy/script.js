function findCourse(){

let search =
document.querySelector("input").value;

if(search === ""){
alert("Please enter a course name");
}
else{
alert("Searching for: " + search);
}

}