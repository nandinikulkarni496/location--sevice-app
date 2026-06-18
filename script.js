function getLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showPosition);

}
else{

document.getElementById("location").innerHTML =
"Location not supported";

}

}


function showPosition(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;


document.getElementById("location").innerHTML =
"Latitude: "+lat+"<br>Longitude: "+lon;

}