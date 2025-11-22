function calculatebmi() {
    let  weight = prompt("Enter your weight in kg?:");
    let  height = prompt("enter you height in cm?");
    let we=parseFloat(weight);
    let he=parseFloat(height);

    let hei=he/100;

    let bmi=we/(hei*hei);

    document.getElementById("result").innerHTML="your bmi is: " + bmi.toFixed(2);
}
