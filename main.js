let input = document.getElementById("input")
let toF = document.getElementById("toF");
let toC = document.getElementById("toC");
let btn = document.getElementById("btn");
let temp;

btn.onclick = function(){
    temp = Number(input.value);
    if(toF.checked){
        temp = temp * 9/5 +32;
        document.getElementById("h3").textContent = temp.toFixed(1) + "°F";
    }
    else if(toC.checked){
        temp = (temp-32) * (5/9);
        document.getElementById("h3").textContent = temp.toFixed(1) + "°C";
    }
    else{
        document.getElementById("h3").textContent = `Choose a unit`
    }
}

/// degree symbol = alt + 0176
/// emoji = widows + ;